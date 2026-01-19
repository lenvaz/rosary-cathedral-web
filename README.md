# Rosary Cathedral Web

A complete UmiJS + Firebase starter template with authentication, user management, and invite functionality.

## Features

### 🔐 Authentication System

- **Firebase Authentication** integration
- **Login/Signup** flows with form validation
- **Role-based access control** (Admin, Manager, Employee, User, Viewer)
- **Protected routes** and components

### 🌍 Internationalization (i18n)

- **Multi-language support** - English, Spanish, Gujarati
- **Language switcher** in header with flag indicators
- **Comprehensive translations** for all UI elements
- **Locale-aware formatting** for dates, numbers, and currency
- **Easy to extend** - Add new languages by creating locale files

### 👥 User Management

- **Complete CRUD Operations** - Create, Read, Update, Delete users
- **Invite User Flow** with Cloud Functions and email notifications
- **Real-time user list** with Firestore listeners
- **User status management** (activate/deactivate accounts)
- **Role-based permissions** for all user operations
- **Invitation link management** (copy, regenerate)
- **View user details** in read-only modal
- **Edit user information** with form validation
- **Delete users** with confirmation and audit trail
- **Advanced action buttons** with tooltips and loading states

### 🏗️ Technical Stack

- **UmiJS Max** - React framework with built-in features
- **Firebase** - Backend services (Auth, Firestore, Cloud Functions)
- **Ant Design** - UI component library with i18n support
- **TypeScript** - Type safety throughout
- **Internationalization** - Multi-language support (English, Spanish, Gujarati)
- **pnpm** - Package manager

## Quick Start

### 1. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Add your Firebase configuration
# UMI_APP_FIREBASE_API_KEY=your_api_key_here
# UMI_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
# UMI_APP_FIREBASE_PROJECT_ID=your_project_id
# UMI_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
# UMI_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
# UMI_APP_FIREBASE_APP_ID=your_app_id
```

### 2. Install Dependencies

```bash
# Install main dependencies
pnpm install

# Install Cloud Functions dependencies
cd functions && npm install && cd ..
```

### 3. Development

```bash
# Start development server
pnpm dev

# Start Firebase emulators (optional)
firebase emulators:start
```

### 4. Deployment

```bash
# Deploy everything
pnpm deploy

# Deploy specific services
pnpm deploy:hosting
pnpm deploy:functions
pnpm deploy:rules
pnpm deploy:indexes
```

## User Roles & Permissions

### Role Hierarchy

1. **👑 Admin** - Full system access
2. **🏢 Manager** - Can invite users, manage team
3. **👨‍💼 Employee** - Standard employee access
4. **👤 User** - Basic user access (default)
5. **👁️ Viewer** - Read-only access

### 🎯 User Actions Matrix

| Action                     | Viewer | User | Employee | Manager | Admin |
| -------------------------- | ------ | ---- | -------- | ------- | ----- |
| **Copy Invite Link**       | ✅     | ✅   | ✅       | ✅      | ✅    |
| **View User Details**      | ✅     | ✅   | ✅       | ✅      | ✅    |
| **Edit User**              | ❌     | ❌   | ❌       | ✅      | ✅    |
| **Delete User**            | ❌     | ❌   | ❌       | ❌      | ✅    |
| **Invite User**            | ❌     | ❌   | ❌       | ✅      | ✅    |
| **Toggle User Status**     | ❌     | ❌   | ❌       | ❌      | ✅    |
| **Regenerate Invite Link** | ❌     | ❌   | ❌       | ✅      | ✅    |
| **Access Users Page**      | ❌     | ❌   | ❌       | ✅      | ✅    |

### Access Control Details

- **Copy Invite Link**: Available to all users if invitation link exists
- **View Details**: All authenticated users can view user information
- **Edit User**: Manager+ can edit name, phone, and role (email is read-only)
- **Delete User**: Admin-only with confirmation dialog and audit trail
- **Invite User**: Manager+ can invite new users with role selection
- **Toggle Status**: Admin-only activate/deactivate user accounts
- **Regenerate Link**: Manager+ can generate new invitation links
- **Users Page**: Only Manager+ can access the user management interface

## Invite User Flow

### How It Works

1. **Manager/Admin** clicks "Invite User" button
2. **Fill Form** with user details (name, email, phone, role)
3. **Cloud Function** creates Firebase Auth user
4. **Password Reset Email** sent automatically by Firebase
5. **User Record** created in Firestore with invitation details
6. **Invitation Link** copied to clipboard for manual sharing

### Cloud Functions

- `inviteUser` - Creates user and sends invitation email
- `regenerateInviteLink` - Generates new invitation link
- `updateUserStatus` - Activates/deactivates user accounts
- `deleteUser` - Permanently removes user from Auth and Firestore

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── InviteUser/          # Invite user components
│   │   ├── UserManagement/      # User CRUD components
│   │   ├── LanguageSwitcher/    # Language selection component
│   │   └── UserAvatarDropdown/  # User menu component
│   ├── locales/
│   │   ├── en-US.json          # English translations
│   │   ├── es-ES.json          # Spanish translations
│   │   └── gu-IN.json          # Gujarati translations
│   ├── pages/
│   │   ├── Access/              # Login/Signup pages
│   │   ├── Users/               # User management page
│   │   └── ...
│   ├── models/
│   │   └── auth.ts              # Authentication model
│   ├── types/
│   │   ├── enums.ts             # UserRole enum
│   │   └── user.ts              # User interfaces
│   └── utils/
│       ├── firebase.ts          # Firebase configuration
│       └── i18n.ts              # Internationalization utilities
├── functions/
│   └── src/
│       └── index.ts             # Cloud Functions
├── firestore.rules              # Security rules
├── firebase.json                # Firebase configuration
└── .umirc.ts                   # UmiJS configuration
```

## Security

### Firestore Rules

- **Role-based access** to user documents
- **Managers+** can read all user profiles
- **Users** can only read/update their own profile
- **Invite validation** ensures proper user creation flow

### Authentication

- **Email verification** required for invited users
- **Password reset flow** for secure account setup
- **Role validation** in Cloud Functions and Firestore rules

## Development Tips

### Converting SVG to React Components

This project uses `@svgr/cli` to convert SVG files into React components. This is useful for icons and logos that need to be used as React components.

#### Basic Usage

```bash
# Convert a single SVG file to a React component
npx svgr src/assets/logo.svg --out-dir src/components/icons --typescript

# Convert all SVG files in a directory
npx svgr src/assets/icons --out-dir src/components/icons --typescript

# Convert with custom template (inline, no separate file)
npx svgr src/assets/logo.svg --typescript
```

#### Common Options

```bash
# Generate TypeScript components
npx svgr input.svg --typescript

# Output to specific directory
npx svgr input.svg --out-dir src/components/icons

# Replace colors with currentColor (useful for theming)
npx svgr input.svg --replace-attr-values "#000=currentColor"

# Add custom dimensions
npx svgr input.svg --svg-props "width=24,height=24"

# Generate index file for multiple icons
npx svgr src/assets/icons --out-dir src/components/icons --index-template
```

#### For react-pdf Usage

When using SVGs with `@react-pdf/renderer`, you need to convert the SVG to use react-pdf's SVG primitives (`Svg`, `Path`, `G`, etc.). The standard SVGR output uses DOM elements which don't work with react-pdf. See `src/components/PDF/CertificatePDF/LogoSvg.tsx` for an example of a manually converted SVG for PDF rendering.

### Adding New Roles

1. Update `UserRole` enum in `src/types/enums.ts`
2. Update Firestore rules in `firestore.rules`
3. Update access control in `src/access.ts`
4. Update Cloud Functions validation

### Customizing Invite Flow

- Modify `InviteUserForm.tsx` for different form fields
- Update Cloud Function `inviteUser` for custom logic
- Customize email templates in Firebase Console

### Testing

```bash
# Run Firebase emulators for local testing
firebase emulators:start

# Test Cloud Functions locally
cd functions && npm run serve
```

## Deployment Checklist

- [ ] Update Firebase project ID in `.firebaserc`
- [ ] Configure environment variables
- [ ] Update domain in Cloud Functions (`actionCodeSettings.url`)
- [ ] Deploy Firestore rules: `pnpm deploy:rules`
- [ ] Deploy Cloud Functions: `pnpm deploy:functions`
- [ ] Deploy hosting: `pnpm deploy:hosting`

## Support

## Internationalization (i18n)

### Supported Languages

- **🇺🇸 English (en-US)** - Default language
- **🇪🇸 Spanish (es-ES)** - Complete translation
- **🇮🇳 Gujarati (gu-IN)** - Complete translation

### Language Features

- **Language Switcher**: Available in the header next to user avatar
- **Persistent Selection**: Language preference saved in browser
- **Comprehensive Coverage**: All UI text, messages, and labels translated
- **Locale-aware Formatting**: Dates, numbers, and currency formatted per locale

### Adding New Languages

1. **Create Translation File**:

```bash
# Create new locale file
touch src/locales/fr-FR.json
```

2. **Add Translations**:

```json
{
  "menu.Home": "Accueil",
  "pages.login.title": "Connectez-vous à votre compte"
  // ... add all translation keys
}
```

3. **Update Language Switcher**:

```typescript
// In src/utils/i18n.ts - Add to AVAILABLE_LANGUAGES
{
  key: 'fr-FR',
  label: 'Français',
  flag: '🇫🇷',
  name: 'French',
  nativeName: 'Français',
}
```

### Using Translations in Components

```typescript
import { useIntl } from '@umijs/max';

const MyComponent = () => {
  const intl = useIntl();

  return <div>{intl.formatMessage({ id: 'pages.users.title' })}</div>;
};
```

### Utility Functions

```typescript
import { formatDate, formatNumber, formatCurrency } from '@/utils/i18n';

// Format date according to current locale
const formattedDate = formatDate(new Date());

// Format number with locale-specific separators
const formattedNumber = formatNumber(1234567.89);

// Format currency
const formattedPrice = formatCurrency(99.99, 'USD');
```

This scaffold provides a solid foundation for Firebase-based applications with user management and internationalization. Extend it based on your specific requirements!
