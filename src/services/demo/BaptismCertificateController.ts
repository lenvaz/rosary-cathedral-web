import { BaptismCertificate } from '@/types/certificate';
import { auth, db } from '@/utils/firebase';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

const COLLECTION_NAME = 'baptism-certificates';

/**
 * Create a new baptism certificate
 */
export async function createBaptismCertificate(
  data: Omit<
    BaptismCertificate,
    'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'
  >,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to create baptism certificate',
      );
    }
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: currentUser.uid,
    });

    return {
      success: true,
      id: docRef.id,
      data: { ...data, id: docRef.id },
    };
  } catch (error: any) {
    console.error('Error creating baptism certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to create baptism certificate',
    };
  }
}

/**
 * Update an existing baptism certificate
 */
export async function updateBaptismCertificate(
  id: string,
  data: Partial<Omit<BaptismCertificate, 'id' | 'createdAt' | 'createdBy'>>,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to update baptism certificate',
      );
    }
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
      updatedBy: currentUser.uid,
    });

    return {
      success: true,
      id,
      data: { ...data, id },
    };
  } catch (error: any) {
    console.error('Error updating baptism certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to update baptism certificate',
    };
  }
}

/**
 * Delete a baptism certificate
 */
export async function deleteBaptismCertificate(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);

    return {
      success: true,
      id,
    };
  } catch (error: any) {
    console.error('Error deleting baptism certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to delete baptism certificate',
    };
  }
}

/**
 * Get a single baptism certificate by ID
 */
export async function getBaptismCertificate(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return {
        success: false,
        data: null,
        error: 'Baptism certificate not found',
      };
    }

    return {
      success: true,
      data: { id: docSnap.id, ...docSnap.data() } as BaptismCertificate,
    };
  } catch (error: any) {
    console.error('Error getting baptism certificate:', error);
    return {
      success: false,
      data: null,
      error: error.message || 'Failed to get baptism certificate',
    };
  }
}
