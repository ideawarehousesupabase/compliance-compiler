import { db } from "./firebase";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";

export interface User {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  createdAt: string;
  password?: string;
}

let currentUser: User | null = null;
const listeners: ((user: User | null, loading: boolean) => void)[] = [];

function notifyListeners() {
  listeners.forEach(l => l(currentUser, false));
}

export async function register(input: Pick<User, "fullName" | "companyName" | "email" | "password">): Promise<{ ok: boolean; error?: string; user?: User }> {
  try {
    const mockUid = "mock-user-" + Date.now();
    
    const newUser: User = {
      id: mockUid,
      fullName: input.fullName,
      companyName: input.companyName,
      email: input.email,
      createdAt: new Date().toISOString()
    };

    await setDoc(doc(db, "users", mockUid), newUser);
    currentUser = newUser;
    notifyListeners();
    return { ok: true, user: newUser };
  } catch (err: any) {
    return { ok: false, error: err.message || "Registration failed." };
  }
}

export async function login(email: string, password: string): Promise<{ ok: boolean; error?: string; user?: User }> {
  // Without real auth, we just create a mock session. 
  // In a real app without Firebase Auth, you would query your DB to verify credentials.
  currentUser = {
    id: "mock-user-123",
    fullName: "Mock User",
    companyName: "Mock Company",
    email: email,
    createdAt: new Date().toISOString()
  };
  notifyListeners();
  return { ok: true, user: currentUser };
}

export async function logout(): Promise<void> {
  currentUser = null;
  notifyListeners();
}

export function onAuthChange(callback: (user: User | null, loading: boolean) => void) {
  listeners.push(callback);
  callback(currentUser, false);
  return () => {
    const idx = listeners.indexOf(callback);
    if (idx > -1) listeners.splice(idx, 1);
  };
}

export async function updateCurrentUser(patch: Partial<Pick<User, "fullName" | "companyName" | "email">>): Promise<User | null> {
  if (!currentUser) return null;
  
  const docRef = doc(db, "users", currentUser.id);
  await updateDoc(docRef, patch);
  
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    currentUser = docSnap.data() as User;
    notifyListeners();
    return currentUser;
  }
  return null;
}
