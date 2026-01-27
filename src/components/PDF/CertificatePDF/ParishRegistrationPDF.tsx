import logoImage from '@/assets/logo.png';
import { ParishRegistration } from '@/types/certificate';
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
  headerInfo: {
    fontSize: 9,
    color: '#444',
    marginBottom: 2,
  },
  body: {
    flexDirection: 'column',
  },
  section: {
    marginBottom: 12,
    border: '1pt solid #ddd',
    padding: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: 'Times-Bold',
    marginBottom: 6,
    backgroundColor: '#f0f0f0',
    padding: 4,
    color: '#333',
  },
  fieldRow: {
    flexDirection: 'row',
    marginBottom: 4,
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
  table: {
    marginTop: 5,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: '0.5pt solid #ddd',
    paddingVertical: 4,
  },
  tableHeader: {
    fontSize: 9,
    fontFamily: 'Times-Bold',
    backgroundColor: '#f5f5f5',
  },
  tableCell: {
    fontSize: 9,
    fontFamily: 'Times-Roman',
    paddingHorizontal: 4,
  },
  footer: {
    marginTop: 20,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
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
});
const guStyles = StyleSheet.create({
  page: { fontFamily: 'NotoSansGujarati' },
  text: { fontFamily: 'NotoSansGujarati', fontWeight: 'normal' },
  bold: { fontFamily: 'NotoSansGujarati', fontWeight: 'bold' },
});

interface ParishRegistrationPDFProps {
  certificate: ParishRegistration;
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

const ParishRegistrationPDF: React.FC<ParishRegistrationPDFProps> = ({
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

  const formatSacraments = (sacraments: any) => {
    if (!sacraments) return '';
    const received = [];
    if (sacraments.baptism)
      received.push(t.parishRegistration.sacramentBaptism);
    if (sacraments.firstCommunion) {
      received.push(t.parishRegistration.sacramentFirstCommunion);
    }
    if (sacraments.confirmation) {
      received.push(t.parishRegistration.sacramentConfirmation);
    }
    return received.join(', ') || t.parishRegistration.sacramentNone;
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
              {t.parishRegistration.title}
            </Text>
            <Text
              style={
                isGujarati
                  ? [styles.headerInfo, guStyles.text]
                  : styles.headerInfo
              }
            >
              {t.parishRegistration.formNo}: {certificate.formNo || ''} |{' '}
              {t.parishRegistration.parishionerNumber}:{' '}
              {certificate.parishionerNumber || ''}
            </Text>
            <Text
              style={
                isGujarati
                  ? [styles.headerInfo, guStyles.text]
                  : styles.headerInfo
              }
            >
              {t.parishRegistration.previouslyRegistered}:{' '}
              {certificate.previouslyRegistered
                ? t.parishRegistration.yes
                : t.parishRegistration.no}
            </Text>
          </View>
          <View style={styles.logoContainer}>
            <Image src={logoImage} style={{ width: 50, height: 50 }} />
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.section}>
            <Text
              style={
                isGujarati
                  ? [styles.sectionTitle, guStyles.bold]
                  : styles.sectionTitle
              }
            >
              {t.parishRegistration.generalInfo}
            </Text>
            <FieldRow
              label={t.parishRegistration.area}
              value={certificate.generalInfo?.area}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.address}
              value={certificate.generalInfo?.address}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.householdMobileNo}
              value={certificate.generalInfo?.householdMobileNo}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.primaryLanguage}
              value={certificate.generalInfo?.primaryLanguageSpoken}
              isGujarati={isGujarati}
            />
          </View>

          <View style={styles.section}>
            <Text
              style={
                isGujarati
                  ? [styles.sectionTitle, guStyles.bold]
                  : styles.sectionTitle
              }
            >
              {t.parishRegistration.headOfFamily}
            </Text>
            <FieldRow
              label={t.parishRegistration.name}
              value={`${certificate.headOfFamily?.firstName || ''} ${
                certificate.headOfFamily?.middleName || ''
              } ${certificate.headOfFamily?.lastName || ''}`}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.mobileNumber}
              value={certificate.headOfFamily?.mobileNumber}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.gender}
              value={certificate.headOfFamily?.gender}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.maritalStatus}
              value={certificate.headOfFamily?.maritalStatus}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.birthDate}
              value={formatDate(certificate.headOfFamily?.birthDate)}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.occupation}
              value={certificate.headOfFamily?.occupation}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.email}
              value={certificate.headOfFamily?.email}
              isGujarati={isGujarati}
            />
            <FieldRow
              label={t.parishRegistration.sacramentsReceived}
              value={formatSacraments(
                certificate.headOfFamily?.sacramentsReceived,
              )}
              isGujarati={isGujarati}
            />
          </View>

          {certificate.spouse && (
            <View style={styles.section}>
              <Text
                style={
                  isGujarati
                    ? [styles.sectionTitle, guStyles.bold]
                    : styles.sectionTitle
                }
              >
                {t.parishRegistration.spouse}
              </Text>
              <FieldRow
                label={t.parishRegistration.name}
                value={`${certificate.spouse.firstName || ''} ${
                  certificate.spouse.middleName || ''
                } ${certificate.spouse.lastName || ''}`}
                isGujarati={isGujarati}
              />
              <FieldRow
                label={t.parishRegistration.mobileNumber}
                value={certificate.spouse.mobileNumber}
                isGujarati={isGujarati}
              />
              <FieldRow
                label={t.parishRegistration.gender}
                value={certificate.spouse.gender}
                isGujarati={isGujarati}
              />
              <FieldRow
                label={t.parishRegistration.birthDate}
                value={formatDate(certificate.spouse.birthDate)}
                isGujarati={isGujarati}
              />
              <FieldRow
                label={t.parishRegistration.sacramentsReceived}
                value={formatSacraments(certificate.spouse.sacramentsReceived)}
                isGujarati={isGujarati}
              />
            </View>
          )}

          {certificate.childrenLivingAtAddress &&
            certificate.childrenLivingAtAddress.length > 0 && (
              <View style={styles.section}>
                <Text
                  style={
                    isGujarati
                      ? [styles.sectionTitle, guStyles.bold]
                      : styles.sectionTitle
                  }
                >
                  {t.parishRegistration.childrenLivingAtAddress}
                </Text>
                <View style={styles.table}>
                  <View style={styles.tableRow}>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '40%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '40%' },
                            ]
                      }
                    >
                      {t.parishRegistration.name}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '15%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '15%' },
                            ]
                      }
                    >
                      {t.parishRegistration.sex}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '25%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '25%' },
                            ]
                      }
                    >
                      {t.parishRegistration.birthDate}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '20%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '20%' },
                            ]
                      }
                    >
                      {t.parishRegistration.sacraments}
                    </Text>
                  </View>
                  {certificate.childrenLivingAtAddress.map((child, index) => (
                    <View key={index} style={styles.tableRow}>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '40%' },
                              ]
                            : [styles.tableCell, { width: '40%' }]
                        }
                      >
                        {child.name || ''}
                      </Text>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '15%' },
                              ]
                            : [styles.tableCell, { width: '15%' }]
                        }
                      >
                        {child.sex || ''}
                      </Text>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '25%' },
                              ]
                            : [styles.tableCell, { width: '25%' }]
                        }
                      >
                        {formatDate(child.birthDate)}
                      </Text>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '20%' },
                              ]
                            : [styles.tableCell, { width: '20%' }]
                        }
                      >
                        {formatSacraments(child.sacraments)}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

          {certificate.otherFamilyMembersLivingAtAddress &&
            certificate.otherFamilyMembersLivingAtAddress.length > 0 && (
              <View style={styles.section}>
                <Text
                  style={
                    isGujarati
                      ? [styles.sectionTitle, guStyles.bold]
                      : styles.sectionTitle
                  }
                >
                  {t.parishRegistration.otherFamilyMembers}
                </Text>
                <View style={styles.table}>
                  <View style={styles.tableRow}>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '30%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '30%' },
                            ]
                      }
                    >
                      {t.parishRegistration.name}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '25%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '25%' },
                            ]
                      }
                    >
                      {t.parishRegistration.relationWithHOF}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '15%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '15%' },
                            ]
                      }
                    >
                      {t.parishRegistration.sex}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '30%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '30%' },
                            ]
                      }
                    >
                      {t.parishRegistration.birthDate}
                    </Text>
                  </View>
                  {certificate.otherFamilyMembersLivingAtAddress.map(
                    (member, index) => (
                      <View key={index} style={styles.tableRow}>
                        <Text
                          style={
                            isGujarati
                              ? [
                                  styles.tableCell,
                                  guStyles.text,
                                  { width: '30%' },
                                ]
                              : [styles.tableCell, { width: '30%' }]
                          }
                        >
                          {member.name || ''}
                        </Text>
                        <Text
                          style={
                            isGujarati
                              ? [
                                  styles.tableCell,
                                  guStyles.text,
                                  { width: '25%' },
                                ]
                              : [styles.tableCell, { width: '25%' }]
                          }
                        >
                          {member.relationWithHOF || ''}
                        </Text>
                        <Text
                          style={
                            isGujarati
                              ? [
                                  styles.tableCell,
                                  guStyles.text,
                                  { width: '15%' },
                                ]
                              : [styles.tableCell, { width: '15%' }]
                          }
                        >
                          {member.sex || ''}
                        </Text>
                        <Text
                          style={
                            isGujarati
                              ? [
                                  styles.tableCell,
                                  guStyles.text,
                                  { width: '30%' },
                                ]
                              : [styles.tableCell, { width: '30%' }]
                          }
                        >
                          {formatDate(member.birthDate)}
                        </Text>
                      </View>
                    ),
                  )}
                </View>
              </View>
            )}

          {certificate.childrenStudyingAbroad &&
            certificate.childrenStudyingAbroad.length > 0 && (
              <View style={styles.section}>
                <Text
                  style={
                    isGujarati
                      ? [styles.sectionTitle, guStyles.bold]
                      : styles.sectionTitle
                  }
                >
                  {t.parishRegistration.childrenStudyingAbroad}
                </Text>
                <View style={styles.table}>
                  <View style={styles.tableRow}>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '25%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '25%' },
                            ]
                      }
                    >
                      {t.parishRegistration.name}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '20%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '20%' },
                            ]
                      }
                    >
                      {t.parishRegistration.contactNumber}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '20%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '20%' },
                            ]
                      }
                    >
                      {t.parishRegistration.cityCountry}
                    </Text>
                    <Text
                      style={
                        isGujarati
                          ? [styles.tableCell, guStyles.bold, { width: '35%' }]
                          : [
                              styles.tableCell,
                              styles.tableHeader,
                              { width: '35%' },
                            ]
                      }
                    >
                      {t.parishRegistration.collegeUniversity}
                    </Text>
                  </View>
                  {certificate.childrenStudyingAbroad.map((child, index) => (
                    <View key={index} style={styles.tableRow}>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '25%' },
                              ]
                            : [styles.tableCell, { width: '25%' }]
                        }
                      >
                        {child.name || ''}
                      </Text>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '20%' },
                              ]
                            : [styles.tableCell, { width: '20%' }]
                        }
                      >
                        {child.contactNumber || ''}
                      </Text>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '20%' },
                              ]
                            : [styles.tableCell, { width: '20%' }]
                        }
                      >
                        {child.cityCountry || ''}
                      </Text>
                      <Text
                        style={
                          isGujarati
                            ? [
                                styles.tableCell,
                                guStyles.text,
                                { width: '35%' },
                              ]
                            : [styles.tableCell, { width: '35%' }]
                        }
                      >
                        {child.collegeUniversity || ''}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerRow}>
            <Text
              style={
                isGujarati
                  ? [styles.footerLeft, guStyles.text]
                  : styles.footerLeft
              }
            >
              {t.date}:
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

export default ParishRegistrationPDF;
