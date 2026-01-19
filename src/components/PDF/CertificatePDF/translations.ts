// Certificate PDF translations
// This file contains static translations for PDF generation
// since react-pdf components cannot use React hooks like useIntl

import enUS from '@/locales/en-US.json';
import guIN from '@/locales/gu-IN.json';

export type SupportedLocale = 'en-US' | 'gu-IN';

const translations: Record<SupportedLocale, Record<string, string>> = {
  'en-US': enUS as Record<string, string>,
  'gu-IN': guIN as Record<string, string>,
};

export const getTranslation = (
  locale: SupportedLocale,
  key: string,
): string => {
  return translations[locale]?.[key] || translations['en-US']?.[key] || key;
};

// Helper function to get all certificate-related translations for a locale
export const getCertificateTranslations = (locale: SupportedLocale) => {
  const t = (key: string) => getTranslation(locale, key);

  return {
    // Common PDF fields
    extractFromParochialRegister: t(
      'certificate.pdf.extractFromParochialRegister',
    ),
    forAuthenticity: t('certificate.pdf.forAuthenticity'),
    date: t('certificate.pdf.date'),
    parishPriest: t('certificate.pdf.parishPriest'),

    // Baptism
    baptism: {
      title: t('certificate.baptism.title'),
      baptismNo: t('certificate.baptism.baptismNo'),
      ofTheYear: t('certificate.baptism.ofTheYear'),
      dateOfBaptism: t('certificate.baptism.dateOfBaptism'),
      dateOfBirth: t('certificate.baptism.dateOfBirth'),
      name: t('certificate.baptism.name'),
      surname: t('certificate.baptism.surname'),
      fathersName: t('certificate.baptism.fathersName'),
      mothersName: t('certificate.baptism.mothersName'),
      fathersResidence: t('certificate.baptism.fathersResidence'),
      hisProfession: t('certificate.baptism.hisProfession'),
      nationality: t('certificate.baptism.nationality'),
      godfathersName: t('certificate.baptism.godfathersName'),
      hisResidence: t('certificate.baptism.hisResidence'),
      godmothersName: t('certificate.baptism.godmothersName'),
      herResidence: t('certificate.baptism.herResidence'),
      placeOfBaptism: t('certificate.baptism.placeOfBaptism'),
      ministerOfBaptism: t('certificate.baptism.ministerOfBaptism'),
      dateOfConfirmation: t('certificate.baptism.dateOfConfirmation'),
      dateOfMarriage: t('certificate.baptism.dateOfMarriage'),
      remarks: t('certificate.baptism.remarks'),
    },

    // Burial
    burial: {
      title: t('certificate.burial.title'),
      burialsOfTheYear: t('certificate.burial.burialsOfTheYear'),
      registerNumber: t('certificate.burial.registerNumber'),
      dateOfBurial: t('certificate.burial.dateOfBurial'),
      name: t('certificate.burial.name'),
      surname: t('certificate.burial.surname'),
      age: t('certificate.burial.age'),
      professionRelationship: t('certificate.burial.professionRelationship'),
      domicile: t('certificate.burial.domicile'),
      causeOfDeath: t('certificate.burial.causeOfDeath'),
      dateOfDeath: t('certificate.burial.dateOfDeath'),
      placeOfBurial: t('certificate.burial.placeOfBurial'),
      minister: t('certificate.burial.minister'),
      remarks: t('certificate.burial.remarks'),
    },

    // Marriage
    marriage: {
      title: t('certificate.marriage.title'),
      marriagesDuringYear: t('certificate.marriage.marriagesDuringYear'),
      number: t('certificate.marriage.number'),
      dateOfMarriage: t('certificate.marriage.dateOfMarriage'),
      bridegroomDetails: t('certificate.marriage.bridegroomDetails'),
      brideDetails: t('certificate.marriage.brideDetails'),
      name: t('certificate.marriage.name'),
      surname: t('certificate.marriage.surname'),
      fathersName: t('certificate.marriage.fathersName'),
      mothersName: t('certificate.marriage.mothersName'),
      age: t('certificate.marriage.age'),
      domicile: t('certificate.marriage.domicile'),
      profession: t('certificate.marriage.profession'),
      status: t('certificate.marriage.status'),
      widowWhose: t('certificate.marriage.widowWhose'),
      witnesses: t('certificate.marriage.witnesses'),
      firstWitnessName: t('certificate.marriage.firstWitnessName'),
      firstWitnessDomicile: t('certificate.marriage.firstWitnessDomicile'),
      secondWitnessName: t('certificate.marriage.secondWitnessName'),
      secondWitnessDomicile: t('certificate.marriage.secondWitnessDomicile'),
      ministerName: t('certificate.marriage.ministerName'),
      remarks: t('certificate.marriage.remarks'),
    },

    // Parish Registration
    parishRegistration: {
      title: t('certificate.parishRegistration.title'),
      formNo: t('certificate.parishRegistration.formNo'),
      parishionerNumber: t('certificate.parishRegistration.parishionerNumber'),
      previouslyRegistered: t(
        'certificate.parishRegistration.previouslyRegistered',
      ),
      yes: t('certificate.parishRegistration.yes'),
      no: t('certificate.parishRegistration.no'),
      generalInfo: t('certificate.parishRegistration.generalInfo'),
      area: t('certificate.parishRegistration.area'),
      address: t('certificate.parishRegistration.address'),
      householdMobileNo: t('certificate.parishRegistration.householdMobileNo'),
      primaryLanguage: t('certificate.parishRegistration.primaryLanguage'),
      headOfFamily: t('certificate.parishRegistration.headOfFamily'),
      name: t('certificate.baptism.name'),
      mobileNumber: t('certificate.parishRegistration.mobileNumber'),
      gender: t('certificate.parishRegistration.gender'),
      maritalStatus: t('certificate.parishRegistration.maritalStatus'),
      birthDate: t('certificate.parishRegistration.birthDate'),
      occupation: t('certificate.parishRegistration.occupation'),
      email: t('certificate.parishRegistration.email'),
      sacramentsReceived: t(
        'certificate.parishRegistration.sacramentsReceived',
      ),
      spouse: t('certificate.parishRegistration.spouse'),
      childrenLivingAtAddress: t(
        'certificate.parishRegistration.childrenLivingAtAddress',
      ),
      sex: t('certificate.parishRegistration.sex'),
      sacraments: t('certificate.parishRegistration.sacraments'),
      otherFamilyMembers: t(
        'certificate.parishRegistration.otherFamilyMembers',
      ),
      relationWithHOF: t('certificate.parishRegistration.relationWithHOF'),
      childrenStudyingAbroad: t(
        'certificate.parishRegistration.childrenStudyingAbroad',
      ),
      contactNumber: t('certificate.parishRegistration.contactNumber'),
      cityCountry: t('certificate.parishRegistration.cityCountry'),
      collegeUniversity: t('certificate.parishRegistration.collegeUniversity'),
      sacramentBaptism: t('certificate.parishRegistration.sacramentBaptism'),
      sacramentFirstCommunion: t(
        'certificate.parishRegistration.sacramentFirstCommunion',
      ),
      sacramentConfirmation: t(
        'certificate.parishRegistration.sacramentConfirmation',
      ),
      sacramentNone: t('certificate.parishRegistration.sacramentNone'),
    },
  };
};
