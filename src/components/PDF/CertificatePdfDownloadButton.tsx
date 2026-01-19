import {
  BaptismCertificate,
  BurialCertificate,
  MarriageCertificate,
  ParishRegistration,
} from '@/types/certificate';
import { getLocale } from '@umijs/max';
import React from 'react';
import {
  BaptismCertificatePDF,
  BurialCertificatePDF,
  MarriageCertificatePDF,
  ParishRegistrationPDF,
} from './CertificatePDF';
import { SupportedLocale } from './CertificatePDF/translations';
import PdfDownloadButton from './PdfDownloadButton';

type CertificateType =
  | 'parish-registration'
  | 'baptism'
  | 'marriage'
  | 'burial';

type CertificateData =
  | ParishRegistration
  | BaptismCertificate
  | MarriageCertificate
  | BurialCertificate;

interface CertificatePdfDownloadButtonProps {
  certificate: CertificateData;
  certificateType: CertificateType;
  buttonText?: string;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
  size?: 'large' | 'middle' | 'small';
  icon?: boolean;
}

const CertificatePdfDownloadButton: React.FC<
  CertificatePdfDownloadButtonProps
> = ({
  certificate,
  certificateType,
  buttonText = 'Download',
  type = 'default',
  size = 'middle',
  icon = true,
}) => {
  // Get current locale for PDF translations
  const currentLocale = getLocale() as SupportedLocale;
  const locale: SupportedLocale = currentLocale === 'gu-IN' ? 'gu-IN' : 'en-US';

  const getPdfComponent = () => {
    switch (certificateType) {
      case 'parish-registration':
        return (
          <ParishRegistrationPDF
            certificate={certificate as ParishRegistration}
            locale={locale}
          />
        );
      case 'baptism':
        return (
          <BaptismCertificatePDF
            certificate={certificate as BaptismCertificate}
            locale={locale}
          />
        );
      case 'marriage':
        return (
          <MarriageCertificatePDF
            certificate={certificate as MarriageCertificate}
            locale={locale}
          />
        );
      case 'burial':
        return (
          <BurialCertificatePDF
            certificate={certificate as BurialCertificate}
            locale={locale}
          />
        );
      default:
        return null;
    }
  };

  const getFileName = () => {
    let name = '';

    switch (certificateType) {
      case 'parish-registration':
        name = `parish_registration_${
          (certificate as ParishRegistration).formNo || 'unknown'
        }`;
        break;
      case 'baptism':
        name = `baptism_${
          (certificate as BaptismCertificate).baptismNo || 'unknown'
        }_${(certificate as BaptismCertificate).baptismYear || ''}`;
        break;
      case 'marriage':
        name = `marriage_${
          (certificate as MarriageCertificate).registrationNumber || 'unknown'
        }`;
        break;
      case 'burial':
        name = `burial_${
          (certificate as BurialCertificate).registerNumber || 'unknown'
        }`;
        break;
    }

    return `${name}.pdf`;
  };

  const pdfDocument = getPdfComponent();

  if (!pdfDocument) {
    return null;
  }

  return (
    <PdfDownloadButton
      pdfDocument={pdfDocument}
      fileName={getFileName()}
      buttonText={buttonText}
      type={type}
      size={size}
      icon={icon}
    />
  );
};

export default CertificatePdfDownloadButton;
