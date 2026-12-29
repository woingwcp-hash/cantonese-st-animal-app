/* =========================================================================
   Cloud Sync Engine (Firestore Enterprise, Owner-Scoped Collections) — v3.0
   All listeners are gated inside onAuthStateChanged.
   ========================================================================= */

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  limit,
  addDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import {
  auth,
  db,
  OperationType,
  handleFirestoreError,
  onAuthStateChanged,
  signInWithGoogle
} from './firebase.js';

const VALID_SVO = new Set(['sv', 'svo', 'go_place_act', 's_desc', 'when_svo', 'spvo', 'free']);
const VALID_CLF = new Set(['隻', '條', '個', '本', '杯', '粒']);
const VALID_WH = new Set(['who', 'what_doing', 'where', 'when', 'why', 'infer']);
const VALID_SEQ_CAT = new Set(['routine', 'story']);
const VALID_TEXT = new Set(['none', 'text', 'jyutping']);

function sanitizeConfigPayload(settings, stars) {
  const level = [1, 2, 3].includes(Number(settings.level)) ? Number(settings.level) : 2;
  const svoStructure = VALID_SVO.has(settings.svoStructure) ? settings.svoStructure : 'svo';
  const activeClassifiers = Array.isArray(settings.activeClassifiers)
    ? Array.from(new Set(settings.activeClassifiers.filter((c) => VALID_CLF.has(c)))).slice(0, 6)
    : ['隻', '條', '個', '本', '杯'];
  const ensuredClf = activeClassifiers.length >= 2 ? activeClassifiers : ['隻', '條', '個'];
  const activeWhTypes = Array.isArray(settings.activeWhTypes)
    ? Array.from(new Set(settings.activeWhTypes.filter((w) => VALID_WH.has(w)))).slice(0, 6)
    : ['who', 'what_doing', 'where', 'when', 'why', 'infer'];
  const ensuredWh = activeWhTypes.length >= 1 ? activeWhTypes : ['who', 'what_doing'];
  const seqCategory = VALID_SEQ_CAT.has(settings.seqCategory) ? settings.seqCategory : 'routine';
  const sequencingSteps = [2, 3, 4, 5].includes(Number(settings.sequencingSteps)) ? Number(settings.sequencingSteps) : 3;
  const rateNum = Number(settings.rate);
  const rate = Number.isFinite(rateNum) ? Math.min(1.5, Math.max(0.5, rateNum)) : 0.72;
  const textMode = VALID_TEXT.has(settings.textMode) ? settings.textMode : 'text';
  const safeStars = Math.min(5, Math.max(0, Math.round(Number(stars) || 0)));

  return {
    level,
    svoStructure,
    activeClassifiers: ensuredClf,
    activeWhTypes: ensuredWh,
    seqCategory,
    sequencingSteps,
    autoSpeak: Boolean(settings.autoSpeak),
    expressiveMode: Boolean(settings.expressiveMode),
    fadeColors: Boolean(settings.fadeColors),
    kidFocusMode: Boolean(settings.kidFocusMode),
    rate,
    textMode,
    lowMotion: Boolean(settings.lowMotion),
    scoringBar: Boolean(settings.scoringBar),
    stars: safeStars
  };
}

function clampCount(val) {
  const n = Math.round(Number(val) || 0);
  return Math.min(9999, Math.max(0, n));
}

export function subscribeAuthAndCloudData({ onAuthUser, onConfig, onRecords, onError }) {
  let unsubConfig = null;
  let unsubRecords = null;

  const cleanupDataSubs = () => {
    if (unsubConfig) { unsubConfig(); unsubConfig = null; }
    if (unsubRecords) { unsubRecords(); unsubRecords = null; }
  };

  const unsubAuth = onAuthStateChanged(auth, (user) => {
    cleanupDataSubs();
    onAuthUser(user);
    if (!user) {
      onRecords([]);
      return;
    }

    const cfgPath = `therapistConfigs/${user.uid}`;
    const cfgRef = doc(db, 'therapistConfigs', user.uid);
    unsubConfig = onSnapshot(
      cfgRef,
      (snap) => {
        if (snap.exists()) {
          onConfig(snap.data(), true);
        } else {
          onConfig(null, false);
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.GET, cfgPath);
        } catch (wrapped) {
          if (onError) onError(wrapped);
        }
      }
    );

    const recQuery = query(
      collection(db, 'sessionRecords'),
      where('ownerId', '==', user.uid),
      limit(20)
    );
    unsubRecords = onSnapshot(
      recQuery,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => {
          const ta = a.createdAt && typeof a.createdAt.toMillis === 'function' ? a.createdAt.toMillis() : 0;
          const tb = b.createdAt && typeof b.createdAt.toMillis === 'function' ? b.createdAt.toMillis() : 0;
          return tb - ta;
        });
        onRecords(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'sessionRecords');
        } catch (wrapped) {
          if (onError) onError(wrapped);
        }
      }
    );
  });

  return () => {
    cleanupDataSubs();
    unsubAuth();
  };
}

let configWriteChain = Promise.resolve();

export function saveTherapistConfig(user, settings, stars) {
  if (!user) return Promise.resolve(false);
  const path = `therapistConfigs/${user.uid}`;
  const ref = doc(db, 'therapistConfigs', user.uid);
  const payload = sanitizeConfigPayload(settings, stars);

  const task = configWriteChain
    .catch(() => {})
    .then(async () => {
      try {
        const existing = await getDoc(ref);
        if (existing.exists()) {
          await updateDoc(ref, {
            ...payload,
            updatedAt: serverTimestamp()
          });
        } else {
          await setDoc(ref, {
            ownerId: user.uid,
            ...payload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        }
        return true;
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    });
  configWriteChain = task;
  return task;
}

export async function saveSessionRecord({ childLabel, level, stats, notes }) {
  let user = auth.currentUser;
  if (!user) {
    const authRes = await signInWithGoogle();
    if (authRes.redirected) return { redirected: true };
    if (authRes.needsExternalBrowser || !authRes.user) {
      return {
        saved: false,
        needsExternalBrowser: true,
        standaloneUrl: authRes.standaloneUrl,
        errorCode: authRes.errorCode
      };
    }
    user = authRes.user;
  }

  const ls = stats.listen || { ind: 0, prompt: 0, retry: 0 };
  const s4 = stats.story4 || { ind: 0, prompt: 0, retry: 0 };
  const sd = stats.spotdiff || { ind: 0, prompt: 0, retry: 0 };
  const svoInd = clampCount(stats.svo.ind);
  const svoPrompt = clampCount(stats.svo.prompt);
  const svoRetry = clampCount(stats.svo.retry);
  const clfInd = clampCount(stats.classifier.ind);
  const clfPrompt = clampCount(stats.classifier.prompt);
  const clfRetry = clampCount(stats.classifier.retry);
  const whInd = clampCount(stats.wh.ind);
  const whPrompt = clampCount(stats.wh.prompt);
  const whRetry = clampCount(stats.wh.retry);
  const seqInd = clampCount(stats.sequencing.ind);
  const seqPrompt = clampCount(stats.sequencing.prompt);
  const seqRetry = clampCount(stats.sequencing.retry);
  const listenInd = clampCount(ls.ind);
  const listenPrompt = clampCount(ls.prompt);
  const listenRetry = clampCount(ls.retry);
  const story4Ind = clampCount(s4.ind);
  const story4Prompt = clampCount(s4.prompt);
  const story4Retry = clampCount(s4.retry);
  const spotdiffInd = clampCount(sd.ind);
  const spotdiffPrompt = clampCount(sd.prompt);
  const spotdiffRetry = clampCount(sd.retry);

  const totalInd = svoInd + clfInd + whInd + seqInd + listenInd + story4Ind + spotdiffInd;
  const totalTrials = Math.min(
    209979,
    totalInd +
      svoPrompt + svoRetry +
      clfPrompt + clfRetry +
      whPrompt + whRetry +
      seqPrompt + seqRetry +
      listenPrompt + listenRetry +
      story4Prompt + story4Retry +
      spotdiffPrompt + spotdiffRetry
  );
  const accuracyPct = totalTrials > 0 ? Math.min(100, Math.round((totalInd / totalTrials) * 100)) : 0;

  const docData = {
    ownerId: user.uid,
    childLabel: String(childLabel || '').trim().slice(0, 60),
    level: [1, 2, 3].includes(Number(level)) ? Number(level) : 2,
    svoInd, svoPrompt, svoRetry,
    clfInd, clfPrompt, clfRetry,
    whInd, whPrompt, whRetry,
    seqInd, seqPrompt, seqRetry,
    listenInd, listenPrompt, listenRetry,
    story4Ind, story4Prompt, story4Retry,
    spotdiffInd, spotdiffPrompt, spotdiffRetry,
    totalTrials,
    accuracyPct,
    notes: String(notes || '').trim().slice(0, 500),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  try {
    const created = await addDoc(collection(db, 'sessionRecords'), docData);
    return { saved: true, id: created.id, user };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'sessionRecords');
  }
}

export async function deleteSessionRecord(recordId) {
  if (!auth.currentUser || !recordId) return false;
  const path = `sessionRecords/${recordId}`;
  try {
    await deleteDoc(doc(db, 'sessionRecords', recordId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
