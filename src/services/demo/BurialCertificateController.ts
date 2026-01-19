import { BurialCertificate } from '@/types/certificate';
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

const COLLECTION_NAME = 'burial-certificates';

/**
 * Create a new burial certificate
 */
export async function createBurialCertificate(
  data: Omit<
    BurialCertificate,
    'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'
  >,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to create burial certificate',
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
    console.error('Error creating burial certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to create burial certificate',
    };
  }
}

/**
 * Update an existing burial certificate
 */
export async function updateBurialCertificate(
  id: string,
  data: Partial<Omit<BurialCertificate, 'id' | 'createdAt' | 'createdBy'>>,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to update burial certificate',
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
    console.error('Error updating burial certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to update burial certificate',
    };
  }
}

/**
 * Delete a burial certificate
 */
export async function deleteBurialCertificate(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);

    return {
      success: true,
      id,
    };
  } catch (error: any) {
    console.error('Error deleting burial certificate:', error);
    return {
      success: false,
      error: error.message || 'Failed to delete burial certificate',
    };
  }
}

/**
 * Get a single burial certificate by ID
 */
export async function getBurialCertificate(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return {
        success: false,
        data: null,
        error: 'Burial certificate not found',
      };
    }

    return {
      success: true,
      data: { id: docSnap.id, ...docSnap.data() } as BurialCertificate,
    };
  } catch (error: any) {
    console.error('Error getting burial certificate:', error);
    return {
      success: false,
      data: null,
      error: error.message || 'Failed to get burial certificate',
    };
  }
}
