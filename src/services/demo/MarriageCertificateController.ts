import { MarriageCertificate } from '@/types/certificate';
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

const COLLECTION_NAME = 'marriage-certificates';

/**
 * Create a new marriage certificate
 */
export async function createMarriageCertificate(
  data: Omit<
    MarriageCertificate,
    'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'
  >,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to create marriage certificate',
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
    console.error('Error creating marriage certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to create marriage certificate',
    };
  }
}

/**
 * Update an existing marriage certificate
 */
export async function updateMarriageCertificate(
  id: string,
  data: Partial<Omit<MarriageCertificate, 'id' | 'createdAt' | 'createdBy'>>,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to update marriage certificate',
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
    console.error('Error updating marriage certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to update marriage certificate',
    };
  }
}

/**
 * Delete a marriage certificate
 */
export async function deleteMarriageCertificate(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);

    return {
      success: true,
      id,
    };
  } catch (error: any) {
    console.error('Error deleting marriage certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to delete marriage certificate',
    };
  }
}

/**
 * Get a single marriage certificate by ID
 */
export async function getMarriageCertificate(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return {
        success: false,
        data: null,
        error: 'Marriage certificate not found',
      };
    }

    return {
      success: true,
      data: { id: docSnap.id, ...docSnap.data() } as MarriageCertificate,
    };
  } catch (error: any) {
    console.error('Error getting marriage certificate:', error);
    return {
      success: false,
      data: null,
      error: error.message || 'Failed to get marriage certificate',
    };
  }
}
