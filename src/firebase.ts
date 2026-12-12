import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type { AppState } from './types/ielts';
import { todayStr } from './utils/ieltsEngine';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export { onAuthStateChanged, signInWithPopup, signOut };
export type { User };

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const DATE_PATTERN = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

function clampInt(val: number, min: number, max: number): number {
  const n = Number.isFinite(val) ? Math.trunc(val) : min;
  return Math.min(max, Math.max(min, n));
}

function sanitizeRecordEntries<T>(obj: Record<string, T>, maxKeys: number): Record<string, T> {
  const out: Record<string, T> = {};
  let count = 0;
  for (const [k, v] of Object.entries(obj || {})) {
    if (count >= maxKeys) break;
    if (v !== undefined) {
      out[k] = v;
      count++;
    }
  }
  return out;
}

/**
 * Sanitizes AppState into a blueprint-compliant UserProgress payload matching
 * firebase-blueprint.json & firestore.rules constraints verbatim.
 */
export function buildCloudProgressFields(state: AppState, displayName?: string | null) {
  const safeStageId =
    typeof state.stageId === 'string' &&
    state.stageId.length >= 1 &&
    state.stageId.length <= 32 &&
    ID_PATTERN.test(state.stageId)
      ? state.stageId
      : 's1';

  const safeLastDate =
    typeof state.lastDate === 'string' && DATE_PATTERN.test(state.lastDate)
      ? state.lastDate
      : todayStr();

  const safeCompleted = (Array.isArray(state.completedStages) ? state.completedStages : [])
    .filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 32)
    .slice(0, 32);

  const safeBandGoal =
    state.bandGoal === '5.0-5.5' || state.bandGoal === '6.0-7.0' || state.bandGoal === '7.5+'
      ? state.bandGoal
      : '6.0-7.0';

  const safeTheme = state.theme === 'dark' || state.theme === 'light' ? state.theme : 'light';

  const safeDisplayName = (displayName || '').trim().slice(0, 120);

  return {
    displayName: safeDisplayName,
    stageId: safeStageId,
    cardIdx: clampInt(state.cardIdx, 0, 50),
    practiceQIdx: sanitizeRecordEntries(state.practiceQIdx, 32),
    completedStages: safeCompleted,
    answers: sanitizeRecordEntries(state.answers, 200),
    quizDone: sanitizeRecordEntries(state.quizDone, 100),
    combo: clampInt(state.combo, 0, 10000),
    bestCombo: clampInt(state.bestCombo, 0, 10000),
    streak: clampInt(state.streak, 1, 10000),
    lastDate: safeLastDate,
    sound: Boolean(state.sound),
    showTips: state.showTips !== false,
    bandGoal: safeBandGoal,
    theme: safeTheme,
    passageFontSize: clampInt(state.passageFontSize, 13, 20),
    passageHighlights: sanitizeRecordEntries(state.passageHighlights, 32),
    keywords: (Array.isArray(state.keywords) ? state.keywords : []).slice(0, 200),
    savedVocab: (Array.isArray(state.savedVocab) ? state.savedVocab : []).slice(0, 500),
  };
}

export async function fetchUserCloudProgress(
  uid: string
): Promise<{ exists: boolean; data: Partial<AppState> | null }> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) {
      return { exists: false, data: null };
    }
    return { exists: true, data: snap.data() as Partial<AppState> };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserCloudProgress(
  uid: string,
  state: AppState,
  docExists: boolean,
  displayName?: string | null
): Promise<boolean> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const fields = buildCloudProgressFields(state, displayName);

  try {
    if (docExists) {
      await updateDoc(ref, {
        ...fields,
        updatedAt: serverTimestamp(),
      });
      return true;
    }
    await setDoc(ref, {
      ownerId: uid,
      ...fields,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, docExists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}
