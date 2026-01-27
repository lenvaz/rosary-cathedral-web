import logoImage from '@/assets/logo.png';
import { BurialCertificate } from '@/types/certificate';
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
interface BurialCertificatePDFProps {
  certificate: BurialCertificate;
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

const BurialCertificatePDF: React.FC<BurialCertificatePDFProps> = ({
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
              {t.burial.title}
            </Text>
            <Text
              style={
                isGujarati ? [styles.subtitle, guStyles.text] : styles.subtitle
              }
            >
              {t.extractFromParochialRegister}
            </Text>
          </View>
          <View style={styles.logoContainer}>
            <Image src={logoImage} style={{ width: 50, height: 50 }} />
          </View>
        </View>

        <View style={styles.body}>
          <FieldRow
            label={t.burial.burialsOfTheYear}
            value={certificate.burialYear}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.registerNumber}
            value={certificate.registerNumber}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.dateOfBurial}
            value={formatDate(certificate.dateOfBurial)}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.name}
            value={certificate.name}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.surname}
            value={certificate.surname}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.age}
            value={certificate.age}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.professionRelationship}
            value={certificate.profession || certificate.relationship}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.domicile}
            value={certificate.domicile}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.causeOfDeath}
            value={certificate.causeOfDeath}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.dateOfDeath}
            value={formatDate(certificate.dateOfDeath)}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.placeOfBurial}
            value={certificate.placeOfBurial}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.minister}
            value={certificate.minister}
            isGujarati={isGujarati}
          />
          <FieldRow
            label={t.burial.remarks}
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
              {t.date}: {formatDate(certificate.extractDate)}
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

export default BurialCertificatePDF;
