import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const ready = Boolean(projectId && clientEmail && privateKey);
const adminApp = ready ? (getApps().find((item) => item.name === "raagyatra-admin") || initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId }, "raagyatra-admin")) : null;
export const adminConfigured = Boolean(adminApp);
export const adminAuth = adminApp ? getAuth(adminApp) : null;
export const adminDb = adminApp ? getFirestore(adminApp) : null;


