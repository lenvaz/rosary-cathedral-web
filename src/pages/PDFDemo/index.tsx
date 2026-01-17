import { DemoPDFDocument, PdfDownloadButton } from '@/components/PDF';
import { PageContainer } from '@ant-design/pro-components';
import { Alert, Card, Divider, Space, Typography } from 'antd';
import React, { useState } from 'react';

const { Title, Paragraph, Text } = Typography;

const PDFDemoPage: React.FC = () => {
  const [
    customTitle,
    // setCustomTitle
  ] = useState('PDF & Image Generation Demo');
  const [
    customContent,
    // setCustomContent
  ] = useState(
    'This is a demonstration of PDF and image generation capabilities.',
  );

  const pdfDocument = (
    <DemoPDFDocument
      title={customTitle}
      content={customContent}
      features={[
        'Generate PDF documents from React components',
        'Convert PDF pages to high-quality images',
        'Download as PDF or JPEG images',
        'Support for multi-page documents with ZIP download',
        'High-quality rendering with 2x scale for crisp images',
        'Automatic ZIP packaging for multi-page documents',
      ]}
    />
  );

  return (
    <PageContainer
      ghost
      header={{
        title: 'PDF & Image Generation Demo',
        breadcrumb: {},
      }}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Alert
          message="PDF & Image Generation Feature"
          description="This demo showcases the PDF and image generation functionality ported from alpha-electricals. You can generate PDF documents and convert them to high-quality JPEG images."
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />

        <Card>
          <Title level={3}>Features</Title>
          <Paragraph>
            This implementation includes the following capabilities:
          </Paragraph>
          <ul>
            <li>
              <Text strong>PDF Generation:</Text> Create PDF documents using
              React components with @react-pdf/renderer
            </li>
            <li>
              <Text strong>Image Conversion:</Text> Convert PDF pages to
              high-quality JPEG images using pdfjs-dist
            </li>
            <li>
              <Text strong>Multi-page Support:</Text> Automatically package
              multiple pages into ZIP files when downloading as images
            </li>
            <li>
              <Text strong>High Quality:</Text> Images are rendered at 2x scale
              for crisp, professional output
            </li>
            <li>
              <Text strong>Easy Integration:</Text> Simple component-based API
              for easy integration into any page
            </li>
          </ul>
        </Card>

        <Card>
          <Title level={3}>Try It Out</Title>
          <Paragraph>
            Use the download button below to generate a PDF document or convert
            it to images. The dropdown menu allows you to choose between PDF or
            image format.
          </Paragraph>
          <Space>
            <PdfDownloadButton
              pdfDocument={pdfDocument}
              fileName="demo-document.pdf"
              buttonText="Download Document"
              type="primary"
              size="large"
            />
          </Space>
        </Card>

        <Card>
          <Title level={3}>Technical Details</Title>
          <Divider />
          <Paragraph>
            <Text strong>Dependencies:</Text>
          </Paragraph>
          <ul>
            <li>
              <Text code>@react-pdf/renderer</Text> - For PDF generation from
              React components
            </li>
            <li>
              <Text code>pdfjs-dist</Text> - For rendering PDF pages to canvas
              and converting to images
            </li>
            <li>
              <Text code>jszip</Text> - For packaging multiple page images into
              ZIP files
            </li>
            <li>
              <Text code>dayjs</Text> - For date formatting in PDF documents
            </li>
          </ul>
          <Divider />
          <Paragraph>
            <Text strong>How It Works:</Text>
          </Paragraph>
          <ol>
            <li>
              The PDF document is created using React components with
              @react-pdf/renderer
            </li>
            <li>
              When downloading as PDF, the document is directly generated and
              downloaded
            </li>
            <li>
              When downloading as image:
              <ul>
                <li>
                  The PDF is first generated as a blob using @react-pdf/renderer
                </li>
                <li>
                  pdfjs-dist loads the PDF and renders each page to a canvas
                  element
                </li>
                <li>Each canvas is converted to a JPEG image blob</li>
                <li>
                  For single-page documents, the image is downloaded directly
                </li>
                <li>
                  For multi-page documents, all images are packaged into a ZIP
                  file
                </li>
              </ul>
            </li>
          </ol>
        </Card>

        <Card>
          <Title level={3}>Usage Example</Title>
          <Paragraph>
            Here&apos;s how to use the PDF generation components in your own
            code:
          </Paragraph>
          <pre style={{ background: '#f5f5f5', padding: 16, borderRadius: 4 }}>
            <code>{`import { PdfDownloadButton, DemoPDFDocument } from '@/components/PDF';

const MyComponent = () => {
  const pdfDocument = (
    <DemoPDFDocument
      title="My Document"
      content="Document content here"
      features={['Feature 1', 'Feature 2']}
    />
  );

  return (
    <PdfDownloadButton
      pdfDocument={pdfDocument}
      fileName="my-document.pdf"
      buttonText="Download"
      type="primary"
    />
  );
};`}</code>
          </pre>
        </Card>
      </Space>
    </PageContainer>
  );
};

export default PDFDemoPage;
