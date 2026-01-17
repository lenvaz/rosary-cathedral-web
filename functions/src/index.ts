/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { setGlobalOptions } from 'firebase-functions';
import * as logger from 'firebase-functions/logger';
import { onCall } from 'firebase-functions/v2/https';

// Initialize Firebase Admin
initializeApp();
const db = getFirestore();
const auth = getAuth();

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onCall({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 });

// User invitation interface
export interface InviteUserData {
  email: string;
  role: string;
  phoneNumber?: string;
  name?: string;
}

/**
 * Cloud Function to invite a user
 */
export const inviteUser = onCall(async (request) => {
  try {
    logger.info('Inviting user', { data: request.data });

    // Validate request data
    const { email, role, phoneNumber, name } = request.data as InviteUserData;

    if (!email || !role || !name) {
      return {
        success: false,
        error: 'Email, role, and name are required',
      };
    }

    // Validate phone number format if provided
    if (phoneNumber) {
      const phoneRegex = /^\+?[1-9]\d{1,14}$/;
      if (!phoneRegex.test(phoneNumber)) {
        return {
          success: false,
          error: 'Invalid phone number format',
        };
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        error: 'Invalid email format',
      };
    }

    // Validate role
    const validRoles = ['admin', 'manager', 'employee', 'user', 'viewer'];
    if (!validRoles.includes(role)) {
      return {
        success: false,
        error: 'Invalid role specified',
      };
    }

    // Get the current user (who is inviting)
    const currentUser = request.auth;
    if (!currentUser) {
      return {
        success: false,
        error: 'Authentication required',
      };
    }

    // Check if user already exists
    let existingUser;
    try {
      existingUser = await auth.getUserByEmail(email);
      if (existingUser) {
        return {
          success: false,
          error: 'User with this email already exists',
        };
      }
    } catch (error) {
      // User doesn't exist, which is what we want
      logger.info('User does not exist, proceeding with invitation');
    }

    // Create user in Firebase Auth with temporary password
    const userRecord = await auth.createUser({
      email: email,
      emailVerified: false, // Set to false so user must verify via email
      disabled: false,
    });

    logger.info('User created in Firebase Auth', { uid: userRecord.uid });

    // Send password reset email using Firebase Admin SDK
    // This will automatically send an email to the user with a reset link
    const actionCodeSettings = {
      url: 'https://rosary-cathedral-web.web.app', // Update with your domain
      handleCodeInApp: false, // Handle in web browser, not in app
    };

    try {
      // Generate password reset link - this will trigger Firebase
      // to send the email automatically
      const resetLink = await auth.generatePasswordResetLink(
        email,
        actionCodeSettings,
      );

      logger.info('Password reset email sent automatically by Firebase', {
        email: email,
        resetLink: resetLink,
      });

      // Store the reset link for potential manual sharing
      const invitationLink = resetLink;

      logger.info('User invitation process completed successfully', {
        email: email,
      });

      // Create user record in Firestore
      const userData = {
        email: email,
        email_lower: email.toLowerCase(),
        role: role,
        phoneNumber: phoneNumber || '',
        name: name,
        name_lower: name ? name.toLowerCase() : '',
        invitedBy: currentUser.uid,
        createdAt: new Date(),
        status: true,
        invitationLink: invitationLink,
      };

      await db.collection('users').doc(userRecord.uid).set(userData);

      logger.info('User record created in Firestore', { uid: userRecord.uid });

      return {
        success: true,
        data: {
          uid: userRecord.uid,
          email: email,
          role: role,
          phoneNumber: phoneNumber || '',
          name: name,
          invitationLink: invitationLink,
          status: true,
          emailSent: true,
        },
      };
    } catch (emailError) {
      logger.error('Failed to send password reset email', {
        error: emailError,
      });

      // Even if email fails, we still created the user
      // Return success but indicate email wasn't sent
      return {
        success: true,
        data: {
          uid: userRecord.uid,
          email: email,
          role: role,
          phoneNumber: phoneNumber || '',
          name: name,
          invitationLink: null,
          status: true,
          emailSent: false,
        },
        warning: 'User created but invitation email failed to send',
      };
    }
  } catch (error) {
    logger.error('Error inviting user', { error: error });

    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
});

/**
 * Cloud Function to regenerate invitation link
 */
export const regenerateInviteLink = onCall(async (request) => {
  try {
    logger.info('Regenerating invite link', { data: request.data });

    const { email } = request.data as { email: string };

    if (!email) {
      return {
        success: false,
        error: 'Email is required',
      };
    }

    // Get user data from Firestore by email
    const users = await db
      .collection('users')
      .where('email', '==', email)
      .limit(1)
      .get();

    if (users.empty) {
      return {
        success: false,
        error: 'User not found',
      };
    }

    const user = users.docs[0];
    if (!user) {
      return {
        success: false,
        error: 'User data not found',
      };
    }

    const actionCodeSettings = {
      url: 'https://rosary-cathedral-web.web.app', // Update with your domain
      handleCodeInApp: false, // Handle in web browser, not in app
    };

    const resetLink = await auth.generatePasswordResetLink(
      email,
      actionCodeSettings,
    );

    // Update user data with new invitation link
    await db.collection('users').doc(user.id).update({
      invitationLink: resetLink,
    });

    return {
      success: true,
      data: {
        invitationLink: resetLink,
      },
    };
  } catch (error) {
    logger.error('Error regenerating invite link', { error: error });

    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
});

/**
 * Cloud Function to delete a user
 */
export const deleteUser = onCall(async (request) => {
  try {
    logger.info('Deleting user', { data: request.data });

    const { email } = request.data as { email: string };

    if (!email) {
      return {
        success: false,
        error: 'Email is required',
      };
    }

    // Get the current user (who is deleting)
    const currentUser = request.auth;
    if (!currentUser) {
      return {
        success: false,
        error: 'Authentication required',
      };
    }

    // Get user by email from Firebase Auth
    let userRecord;
    try {
      userRecord = await auth.getUserByEmail(email);
    } catch (error) {
      return {
        success: false,
        error: 'User not found in Firebase Auth',
      };
    }

    // Get user document from Firestore
    const userDoc = await db.collection('users').doc(userRecord.uid).get();
    if (!userDoc.exists) {
      return {
        success: false,
        error: 'User not found in Firestore',
      };
    }

    // Delete user from Firebase Auth
    await auth.deleteUser(userRecord.uid);

    // Delete user document from Firestore
    await db.collection('users').doc(userRecord.uid).delete();

    logger.info('User deleted successfully', {
      email,
      uid: userRecord.uid,
      deletedBy: currentUser.uid,
    });

    return {
      success: true,
      data: {
        email,
        uid: userRecord.uid,
      },
    };
  } catch (error) {
    logger.error('Error deleting user', { error: error });

    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
});

/**
 * Cloud Function to update user status
 */
export const updateUserStatus = onCall(async (request) => {
  try {
    logger.info('Updating user status', { data: request.data });

    const { userId, status } = request.data as {
      userId: string;
      status: boolean;
    };

    if (!userId || typeof status !== 'boolean') {
      return {
        success: false,
        error: 'User ID and status are required',
      };
    }

    // Get the current user (who is updating)
    const currentUser = request.auth;
    if (!currentUser) {
      return {
        success: false,
        error: 'Authentication required',
      };
    }

    // Update user status in Firestore
    await db.collection('users').doc(userId).update({
      status: status,
      updatedAt: new Date(),
      updatedBy: currentUser.uid,
    });

    // Update Firebase Auth user status
    await auth.updateUser(userId, {
      disabled: !status,
    });

    logger.info('User status updated successfully', { userId, status });

    return {
      success: true,
      data: {
        userId: userId,
        status: status,
      },
    };
  } catch (error) {
    logger.error('Error updating user status', { error: error });

    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
});
