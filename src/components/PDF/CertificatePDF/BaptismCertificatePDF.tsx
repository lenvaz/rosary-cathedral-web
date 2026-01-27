import logoImage from '@/assets/logo.png';
import { BaptismCertificate } from '@/types/certificate';
import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import dayjs from 'dayjs';
import React from 'react';
import { ensurePdfFontsRegistered } from './pdfFonts';
import { getCertificateTranslations, SupportedLocale } from './translations';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontSize: 11,
    fontFamily: 'Times-Roman',
  },
  headerContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottom: '1.5pt solid #333',
  },
  headerContent: {
    flex: 1,
    textAlign: 'center',
    paddingRight: 60,
  },
  logoContainer: {
    width: 50,
    height: 50,
    position: 'absolute',
    right: 0,
    top: 0,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontFamily: 'Times-Bold',
    marginBottom: 6,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 9,
    marginBottom: 8,
    color: '#444',
  },
  body: {
    flexDirection: 'column',
    marginTop: 10,
  },
  fieldRow: {
    flexDirection: 'row',
    marginBottom: 6,
    borderBottom: '0.5pt solid #ddd',
    paddingBottom: 4,
    alignItems: 'center',
  },
  fieldLabelContainer: {
    width: 170,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 10,
  },
  fieldLabelText: {
    fontSize: 10,
    fontFamily: 'Times-Bold',
  },
  fieldColon: {
    fontSize: 10,
    fontFamily: 'Times-Bold',
  },
  fieldValue: {
    flex: 1,
    fontSize: 10,
    fontFamily: 'Times-Roman',
    paddingLeft: 5,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    right: 40,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
  },
  footerLeft: {
    fontSize: 10,
    fontFamily: 'Times-Roman',
  },
  footerRight: {
    fontSize: 10,
    fontFamily: 'Times-Bold',
    textAlign: 'right',
  },
  authenticity: {
    marginTop: 20,
    fontSize: 10,
    fontFamily: 'Times-Italic',
    color: '#444',
  },
});

const guStyles = StyleSheet.create({
  page: { fontFamily: 'NotoSansGujarati' },
  text: { fontFamily: 'NotoSansGujarati', fontWeight: 'normal' },
  bold: { fontFamily: 'NotoSansGujarati', fontWeight: 'bold' },
});

interface BaptismCertificatePDFProps {
  certificate: BaptismCertificate;
  locale?: SupportedLocale;
}

// Helper component for field rows
const FieldRow: React.FC<{
  label: string;
  value: string | number | undefined;
  isGujarati?: boolean;
}> = ({ label, value, isGujarati }) => (
  <View style={styles.fieldRow}>
    <View style={styles.fieldLabelContainer}>
      <Text
        style={
          isGujarati
            ? [styles.fieldLabelText, guStyles.bold]
            : styles.fieldLabelText
        }
      >
        {label}
      </Text>
      <Text
        style={
          isGujarati ? [styles.fieldColon, guStyles.bold] : styles.fieldColon
        }
      >
        :
      </Text>
    </View>
    <Text
      style={
        isGujarati ? [styles.fieldValue, guStyles.text] : styles.fieldValue
      }
    >
      {value || ''}
    </Text>
  </View>
);

const BaptismCertificatePDF: React.FC<BaptismCertificatePDFProps> = ({
  certificate,
  locale = 'en-US',
}) => {
  const t = getCertificateTranslations(locale);
  const isGujarati = locale === 'gu-IN';

  ensurePdfFontsRegistered();

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    try {
      return dayjs(dateStr).format('DD/MM/YYYY');
    } catch {
      return dateStr;
    }
  };

  return (
    <Document>
      <Page
        size="A4"
        style={isGujarati ? [styles.page, guStyles.page] : styles.page}
      >
        <View style={styles.headerContainer}>
          <View style={styles.headerContent}>
            <Text
              style={isGujarati ? [styles.title, guStyles.bold] : styles.title}
            >
              {t.baptism.title}
            </Text>
            <Text
              style={
                isGujarati ? [styles.subtitle, guStyles.text] : styles.subtitle
              }
            >
              {t.extractFromParochialRegister}
            </Text>
            <Text
              style={
                isGujarati ? [styles.subtitle, guStyles.text] : styles.subtitle
              }
            >
              {t.baptism.baptismNo} {certificate.baptismNo || ''}{' '}
              {t.baptism.ofTheYear} {certificate.baptismYear || ''}
            </Text>
          </View>
          <View style={styles.logoContainer}>
            <Image src={logoImage} style={{ width: 50, height: 50 }} />
          </View>
        </View>

        <View style={styles.body}>
          <FieldRow
            label={t.baptism.dateOfBaptism}
            value={formatDate(certificate.dateOfBaptism)}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.dateOfBirth}
            value={formatDate(certificate.dateOfBirth)}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.name}
            value={certificate.name}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.surname}
            value={certificate.surname}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.fathersName}
            value={certificate.fathersName}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.mothersName}
            value={certificate.mothersName}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.fathersResidence}
            value={certificate.fathersResidence}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.hisProfession}
            value={certificate.hisProfession}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.nationality}
            value={certificate.nationality}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.godfathersName}
            value={certificate.godfathersName}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.hisResidence}
            value={certificate.godfathersResidence}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.godmothersName}
            value={certificate.godmothersName}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.herResidence}
            value={certificate.godmothersResidence}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.placeOfBaptism}
            value={certificate.placeOfBaptism}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.ministerOfBaptism}
            value={certificate.ministerOfBaptism}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.dateOfConfirmation}
            value={formatDate(certificate.dateOfConfirmation)}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.dateOfMarriage}
            value={formatDate(certificate.dateOfMarriage)}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.baptism.remarks}
            value={certificate.remarks}
            isGujarati={isGujarati}
          />
        </View>

        <View style={styles.footer}>
          <View style={styles.authenticity}>
            <Text style={isGujarati ? guStyles.text : undefined}>
              {t.forAuthenticity}
            </Text>
          </View>
          <View style={styles.footerRow}>
            <Text
              style={
                isGujarati
                  ? [styles.footerLeft, guStyles.text]
                  : styles.footerLeft
              }
            >
              {t.date}:{' '}
              {certificate.extractAuthenticityDate
                ? formatDate(certificate.extractAuthenticityDate)
                : ''}
            </Text>
            <Text
              style={
                isGujarati
                  ? [styles.footerRight, guStyles.bold]
                  : styles.footerRight
              }
            >
              {t.parishPriest}
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default BaptismCertificatePDF;
