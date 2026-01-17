import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import React from 'react';

// Create styles for Demo PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontSize: 12,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 30,
    textAlign: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 10,
    color: '#37b557',
  },
  paragraph: {
    fontSize: 11,
    lineHeight: 1.5,
    marginBottom: 10,
    color: '#333',
  },
  listItem: {
    fontSize: 11,
    lineHeight: 1.5,
    marginBottom: 5,
    marginLeft: 20,
    color: '#333',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 10,
    color: '#999',
    borderTop: '1pt solid #eee',
    paddingTop: 10,
  },
  highlight: {
    backgroundColor: '#E6F7F0',
    padding: 15,
    borderRadius: 5,
    marginBottom: 15,
  },
  highlightText: {
    fontSize: 11,
    lineHeight: 1.6,
    color: '#333',
  },
});

interface DemoPDFDocumentProps {
  title?: string;
  content?: string;
  features?: string[];
}

const DemoPDFDocument: React.FC<DemoPDFDocumentProps> = ({
  title = 'PDF & Image Generation Demo',
  content = 'This is a demonstration of PDF and image generation capabilities.',
  features = [
    'Generate PDF documents from React components',
    'Convert PDF pages to high-quality images',
    'Download as PDF or JPEG images',
    'Support for multi-page documents with ZIP download',
  ],
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>
          Rosary Cathedral Web - Document Generation System
        </Text>
      </View>

      {/* Content Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.paragraph}>{content}</Text>
      </View>

      {/* Highlight Box */}
      <View style={styles.highlight}>
        <Text style={styles.highlightText}>
          This document demonstrates the PDF and image generation functionality
          ported from alpha-electricals. You can download this document as a PDF
          file or convert it to high-quality JPEG images.
        </Text>
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Features</Text>
        {features.map((feature, index) => (
          <Text key={index} style={styles.listItem}>
            • {feature}
          </Text>
        ))}
      </View>

      {/* Technical Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Technical Implementation</Text>
        <Text style={styles.paragraph}>
          The PDF generation uses @react-pdf/renderer to create PDF documents
          from React components. For image conversion, we use pdfjs-dist to
          render PDF pages to canvas elements, which are then converted to JPEG
          images.
        </Text>
        <Text style={styles.paragraph}>
          Multi-page documents are automatically packaged into ZIP files when
          downloading as images, making it easy to share or archive multiple
          pages.
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text>Generated on {new Date().toLocaleDateString()}</Text>
        <Text>Rosary Cathedral Web - PDF Generation System</Text>
      </View>
    </Page>
  </Document>
);

export default DemoPDFDocument;
