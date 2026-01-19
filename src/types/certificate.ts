// Certificate type definitions

// 1. Parish Registration Certificate
// Collection: parish-registrations
export interface ParishRegistration {
  id?: string; // Firestore document ID

  // Form-Level Information
  formNo: string;
  formNo_lower: string; // For search
  parishionerNumber: string; // For Parish use only
  previouslyRegistered: boolean;

  // General Info
  generalInfo: {
    area: string;
    area_lower: string;
    address: string;
    address_lower: string;
    householdMobileNo: string;
    primaryLanguageSpoken: string;
    primaryLanguageSpoken_lower: string;
  };

  // Head of Family (HOF)
  headOfFamily: {
    firstName: string;
    firstName_lower: string;
    middleName?: string;
    middleName_lower?: string;
    lastName: string;
    lastName_lower: string;
    mobileNumber: string;
    gender: 'M' | 'F';
    maritalStatus: 'Single' | 'Married';
    birthDate: string; // YYYY-MM-DD format
    occupation?: string;
    occupation_lower?: string;
    email?: string;
    email_lower?: string;
    sacramentsReceived: {
      baptism: boolean;
      firstCommunion: boolean;
      confirmation: boolean;
    };
  };

  // Spouse (Optional)
  spouse?: {
    firstName: string;
    firstName_lower: string;
    middleName?: string;
    middleName_lower?: string;
    lastName: string;
    lastName_lower: string;
    mobileNumber: string;
    gender: 'M' | 'F';
    maritalStatus: 'Single' | 'Married';
    birthDate: string; // YYYY-MM-DD format
    occupation?: string;
    occupation_lower?: string;
    email?: string;
    email_lower?: string;
    sacramentsReceived: {
      baptism: boolean;
      firstCommunion: boolean;
      confirmation: boolean;
    };
  };

  // Children living at address
  childrenLivingAtAddress: Array<{
    name: string;
    name_lower: string;
    sex: string; // 'M' | 'F'
    birthDate: string; // YYYY-MM-DD format
    sacraments: {
      baptism: boolean;
      firstCommunion: boolean;
      confirmation: boolean;
    };
  }>;

  // Other Family Members living at address
  otherFamilyMembersLivingAtAddress: Array<{
    name: string;
    name_lower: string;
    relationWithHOF: string;
    relationWithHOF_lower: string;
    sex: string; // 'M' | 'F'
    birthDate: string; // YYYY-MM-DD format
    sacraments: {
      baptism: boolean;
      firstCommunion: boolean;
      confirmation: boolean;
    };
  }>;

  // Children studying abroad/outstation
  childrenStudyingAbroad: Array<{
    name: string;
    name_lower: string;
    contactNumber?: string;
    cityCountry?: string;
    cityCountry_lower?: string;
    collegeUniversity?: string;
    collegeUniversity_lower?: string;
    course?: string;
    course_lower?: string;
  }>;

  // Metadata
  createdAt: any; // Firestore Timestamp
  updatedAt?: any; // Firestore Timestamp
  createdBy?: string; // User ID
  updatedBy?: string; // User ID
}

// 2. Baptism Certificate
// Collection: baptism-certificates
export interface BaptismCertificate {
  id?: string; // Firestore document ID

  // Core Details
  baptismNo: number;
  baptismYear: number;
  dateOfBaptism: string; // YYYY-MM-DD format

  // Personal Information
  name: string;
  name_lower: string;
  surname?: string;
  surname_lower?: string;
  dateOfBirth?: string; // YYYY-MM-DD format

  // Parental Information
  fathersName?: string;
  fathersName_lower?: string;
  mothersName?: string;
  mothersName_lower?: string;
  fathersResidence?: string;
  fathersResidence_lower?: string;

  // Personal Attributes (of the baptized)
  hisProfession?: string;
  hisProfession_lower?: string;
  nationality?: string;
  nationality_lower?: string;

  // Godparent Information
  godfathersName?: string;
  godfathersName_lower?: string;
  godfathersResidence?: string;
  godfathersResidence_lower?: string;
  godmothersName?: string;
  godmothersName_lower?: string;
  godmothersResidence?: string;
  godmothersResidence_lower?: string;

  // Baptism Event Details
  placeOfBaptism?: string;
  placeOfBaptism_lower?: string;
  ministerOfBaptism?: string;
  ministerOfBaptism_lower?: string;

  // Subsequent Sacraments
  dateOfConfirmation?: string; // YYYY-MM-DD format
  dateOfMarriage?: string; // YYYY-MM-DD format

  // Additional Information
  remarks?: string;
  remarks_lower?: string;

  // Authenticity
  extractAuthenticityDate?: string; // YYYY-MM-DD format

  // Metadata
  createdAt: any; // Firestore Timestamp
  updatedAt?: any; // Firestore Timestamp
  createdBy?: string; // User ID
  updatedBy?: string; // User ID
}

// 3. Marriage Certificate
// Collection: marriage-certificates
export interface MarriageCertificate {
  id?: string; // Firestore document ID

  // Header/Metadata Fields
  yearOfMarriageRegistration: number;
  registrationNumber: string;
  registrationNumber_lower: string; // For search

  // Core Certificate Data
  dateOfMarriages: string; // YYYY-MM-DD format

  // Bridegroom's Details
  bridegroomName: string;
  bridegroomName_lower: string;
  bridegroomSurname: string;
  bridegroomSurname_lower: string;
  bridegroomFatherName: string;
  bridegroomFatherName_lower: string;
  bridegroomMotherName: string;
  bridegroomMotherName_lower: string;
  bridegroomAge: number;
  bridegroomDomicile: string;
  bridegroomDomicile_lower: string;
  bridegroomProfession: string;
  bridegroomProfession_lower: string;
  bridegroomStatus: 'Bachelor' | 'Widower';

  // Bride's Details
  brideName: string;
  brideName_lower: string;
  brideSurname: string;
  brideSurname_lower: string;
  brideFatherName: string;
  brideFatherName_lower: string;
  brideMotherName: string;
  brideMotherName_lower: string;
  brideAge: number;
  brideDomicile: string;
  brideDomicile_lower: string;
  brideStatus: 'Spinster' | 'Widow';

  // Conditional Widow/Widower Details (only if applicable)
  widowWhose?: string; // Name of previous spouse
  widowWhose_lower?: string;

  // First Witness Details
  firstWitnessName: string;
  firstWitnessName_lower: string;
  firstWitnessSurname: string;
  firstWitnessSurname_lower: string;
  firstWitnessDomicile: string;
  firstWitnessDomicile_lower: string;

  // Second Witness Details
  secondWitnessName: string;
  secondWitnessName_lower: string;
  secondWitnessSurname: string;
  secondWitnessSurname_lower: string;
  secondWitnessDomicile: string;
  secondWitnessDomicile_lower: string;

  // Other Details
  ministerName: string;
  ministerName_lower: string;
  remarks?: string;
  remarks_lower?: string;

  // Metadata
  createdAt: any; // Firestore Timestamp
  updatedAt?: any; // Firestore Timestamp
  createdBy?: string; // User ID
  updatedBy?: string; // User ID
}

// 4. Burial Certificate
// Collection: burial-certificates
export interface BurialCertificate {
  id?: string; // Firestore document ID

  // Register Identification
  burialYear: number;
  registerNumber: string;
  registerNumber_lower: string; // For search

  // Main Details
  dateOfBurial: string; // YYYY-MM-DD format
  name: string;
  name_lower: string;
  surname: string;
  surname_lower: string;
  age: number;
  profession?: string;
  profession_lower?: string;
  relationship?: string; // Relationship to family member
  relationship_lower?: string;
  domicile: string;
  domicile_lower: string;
  causeOfDeath?: string;
  causeOfDeath_lower?: string;
  dateOfDeath: string; // YYYY-MM-DD format
  placeOfBurial: string;
  placeOfBurial_lower: string;
  minister: string;
  minister_lower: string;
  remarks?: string;
  remarks_lower?: string;

  // Authenticity
  extractDate?: string; // YYYY-MM-DD format (date when extract was issued)

  // Metadata
  createdAt: any; // Firestore Timestamp
  updatedAt?: any; // Firestore Timestamp
  createdBy?: string; // User ID
  updatedBy?: string; // User ID
}
