import { ParishRegistration } from '@/types/certificate';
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

const COLLECTION_NAME = 'parish-registrations';

/**
 * Create a new parish registration
 */
export async function createParishRegistration(
  data: Omit<
    ParishRegistration,
    'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy'
  >,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to create parish registration',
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
    console.error('Error creating parish registration:', error);
    return {
      success: false,
      error: error.message || 'Failed to create parish registration',
    };
  }
}

/**
 * Update an existing parish registration
 */
export async function updateParishRegistration(
  id: string,
  data: Partial<Omit<ParishRegistration, 'id' | 'createdAt' | 'createdBy'>>,
) {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error(
        'User must be authenticated to update parish registration',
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
    console.error('Error updating parish registration:', error);
    return {
      success: false,
      error: error.message || 'Failed to update parish registration',
    };
  }
}

/**
 * Delete a parish registration
 */
export async function deleteParishRegistration(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);

    return {
      success: true,
      id,
    };
  } catch (error: any) {
    console.error('Error deleting parish registration:', error);
    return {
      success: false,
      error: error.message || 'Failed to delete parish registration',
    };
  }
}

/**
 * Get a single parish registration by ID
 */
export async function getParishRegistration(id: string) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return {
        success: false,
        data: null,
        error: 'Parish registration not found',
      };
    }

    return {
      success: true,
      data: { id: docSnap.id, ...docSnap.data() } as ParishRegistration,
    };
  } catch (error: any) {
    console.error('Error getting parish registration:', error);
    return {
      success: false,
      data: null,
      error: error.message || 'Failed to get parish registration',
    };
  }
}
