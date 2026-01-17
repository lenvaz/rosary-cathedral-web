/**
 * Get the pdfjs-dist version to ensure worker version matching
 * This reads the version from the installed package.json
 */

let cachedVersion: string | null = null;

export const getPdfJsVersion = (): string => {
  if (cachedVersion) {
    return cachedVersion;
  }

  // Try multiple methods to get the version
  try {
    // Method 1: Try to read from the installed pdfjs-dist package
    // Try require first (works in Node.js and some bundlers)
    if (typeof require !== 'undefined') {
      try {
        const pdfjsPackage = require('pdfjs-dist/package.json');
        if (pdfjsPackage?.version) {
          cachedVersion = pdfjsPackage.version;
          return cachedVersion;
        }
      } catch (e) {
        // require might not work, try dynamic import
      }
    }

    // Method 1b: Try dynamic import (works in modern bundlers)
    // Note: This is async, so we'll handle it in the component if needed
    // For now, we'll rely on require or fallback
  } catch (e) {
    // Continue to fallback methods
  }

  try {
    // Method 2: Try to get from our package.json
    if (typeof require !== 'undefined') {
      try {
        const ourPackage = require('../../package.json');
        const pdfjsDep =
          ourPackage.dependencies?.['pdfjs-dist'] ||
          ourPackage.devDependencies?.['pdfjs-dist'];
        if (pdfjsDep) {
          // Extract version from range (e.g., "^5.4.149" -> "5.4.149")
          const versionMatch = pdfjsDep.match(/(\d+\.\d+\.\d+)/);
          if (versionMatch) {
            cachedVersion = versionMatch[1];
            return cachedVersion;
          }
        }
      } catch (e2) {
        // Continue to fallback
      }
    }
  } catch (e) {
    // Continue to fallback
  }

  // Method 3: Try to get version from the actual pdfjs-dist module at runtime
  // This is a fallback that might work if the module exports version info
  try {
    // We'll try to get this dynamically when pdfjs-dist is imported
    // For now, use a reasonable default
  } catch (e) {
    // Ignore
  }

  // Final fallback - use a default version
  // Note: This might cause version mismatch if the installed version is different
  // Update this if you get version mismatch errors
  // Based on common installed versions, try 5.4.530 first (common patch version)
  cachedVersion = '5.4.530';
  console.warn(
    `Could not determine pdfjs-dist version automatically. Using fallback: ${cachedVersion}. ` +
      'If you encounter version mismatch errors, check your node_modules/pdfjs-dist/package.json and update the fallback version in src/utils/pdfjs-version.ts',
  );
  return cachedVersion;
};
