import { db } from './firebase';
import {
    collection, addDoc, updateDoc, doc, query,
    orderBy, getDocs, Timestamp, where
} from 'firebase/firestore';

export interface SessionRecord {
    id?: string;
    employeeId: string;
    employeeName: string;
    loginTime: Timestamp;
    logoutTime: Timestamp | null;
    durationMinutes: number | null;
    manualRead: boolean;
}

const SESSIONS = 'sessions';

export async function startSession(employeeId: string, employeeName: string): Promise<string> {
    const ref = await addDoc(collection(db, SESSIONS), {
        employeeId,
        employeeName,
        loginTime: Timestamp.now(),
        logoutTime: null,
        durationMinutes: null,
        manualRead: false,
    });
    return ref.id;
}

export async function endSession(sessionId: string, loginTime: Date): Promise<void> {
    const now = new Date();
    const durationMinutes = Math.round((now.getTime() - loginTime.getTime()) / 60000);
    await updateDoc(doc(db, SESSIONS, sessionId), {
        logoutTime: Timestamp.now(),
        durationMinutes,
    });
}

export async function confirmManualRead(sessionId: string): Promise<void> {
    await updateDoc(doc(db, SESSIONS, sessionId), {
        manualRead: true,
    });
}

export async function getRecentSessions(limitDays = 7): Promise<SessionRecord[]> {
    const since = new Date();
    since.setDate(since.getDate() - limitDays);
    const q = query(
        collection(db, SESSIONS),
        where('loginTime', '>=', Timestamp.fromDate(since)),
        orderBy('loginTime', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as SessionRecord));
}
