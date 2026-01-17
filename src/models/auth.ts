// Auth
import { getUserData } from '@/services/demo/UserController';
import { UserRole } from '@/types/enums';
import { UserData } from '@/types/user';
import { auth } from '@/utils/firebase';
import { useModel } from '@umijs/max';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import { useEffect, useState } from 'react';

const useAuth = () => {
  const { setInitialState } = useModel('@@initialState');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);

  const updateAuthData = async (user: User | null) => {
    if (!user) {
      setUserData(null);
      setInitialState((s) => ({
        ...s,
        currentUser: undefined,
        authLoading: false,
      }));
      return;
    }
    // get user data from firestore
    const _userData = await getUserData({ userId: user?.uid || '' });
    if (_userData?.success && _userData.data) {
      const userData = _userData.data as any; // Type assertion for Firestore data
      const userInfo: UserData = {
        id: user.uid,
        email: userData.email || user.email || '',
        name: userData.name || '',
        role: userData.role || UserRole.User,
        status: userData.status ?? true,
        phoneNumber: userData.phoneNumber,
        createdAt: userData.createdAt?.toDate?.() || new Date(),
      };
      setUserData(userInfo);
      setInitialState((s) => ({
        ...s,
        currentUser: userInfo,
        authLoading: false,
      }));
    } else {
      setUserData(null);
      setInitialState((s) => ({
        ...s,
        currentUser: undefined,
        authLoading: false,
      }));
    }
  };

  useEffect(() => {
    setLoading(true);
    setInitialState((s) => ({ ...s, authLoading: true }));
    if (!auth) {
      setLoading(false);
      setInitialState((s) => ({ ...s, authLoading: false }));
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      await updateAuthData(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    if (!auth) {
      return false;
    }
    setLoginLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } finally {
      setLoginLoading(false);
    }
  };

  const logout = async () => {
    if (!auth) {
      return;
    }
    await signOut(auth);
  };

  return {
    userData,
    loading,
    loginLoading,
    login,
    logout,
  };
};

export default useAuth;
