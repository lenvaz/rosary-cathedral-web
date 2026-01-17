import { getPdfJsVersion } from '@/utils/pdfjs-version';
import { DownloadOutlined, PictureOutlined } from '@ant-design/icons';
import { pdf, PDFDownloadLink } from '@react-pdf/renderer';
import { Button, Dropdown, MenuProps, message } from 'antd';
import React, { ReactElement, useState } from 'react';

interface PdfDownloadButtonProps {
  pdfDocument: ReactElement;
  fileName?: string;
  buttonText?: string;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
  size?: 'large' | 'middle' | 'small';
  icon?: boolean;
}

const PdfDownloadButton: React.FC<PdfDownloadButtonProps> = ({
  pdfDocument,
  fileName = 'document.pdf',
  buttonText = 'Download PDF',
  type = 'default',
  size = 'middle',
  icon = true,
}) => {
  const [loading, setLoading] = useState(false);

  const handleDownloadImage = async () => {
    setLoading(true);
    try {
      // Generate PDF blob using @react-pdf/renderer
      const blob = await pdf(pdfDocument).toBlob();
      const arrayBuffer = await blob.arrayBuffer();

      // Use PDF.js to render PDF to canvas
      const pdfjsLib = await import('pdfjs-dist');

      // Set up worker with proper configuration
      // Try to get version from the module itself, fallback to utility function
      let pdfjsVersion = (pdfjsLib as any).version;
      if (!pdfjsVersion) {
        // Try to get from the build info if available
        pdfjsVersion = (pdfjsLib as any).build || (pdfjsLib as any).__version;
      }
      if (!pdfjsVersion) {
        // Fallback to utility function
        pdfjsVersion = getPdfJsVersion();
      }

      if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        // Use unpkg CDN with the actual installed version
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.mjs`;
      }

      // Load the PDF document
      const pdfDoc = await pdfjsLib.getDocument({
        data: arrayBuffer,
        // Use the version for cmaps as well
        cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjsVersion}/cmaps/`,
        cMapPacked: true,
      }).promise;

      // Get total number of pages
      const numPages = pdfDoc.numPages;

      // Create a zip file if there are multiple pages
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();

      // Set scale for high quality
      const scale = 2.0;

      // Process each page
      for (let pageNum = 1; pageNum <= numPages; pageNum++) {
        // Get the page
        const page = await pdfDoc.getPage(pageNum);
        const viewport = page.getViewport({ scale });

        // Create canvas
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        // Render PDF page to canvas
        const renderContext = {
          canvasContext: context!,
          viewport: viewport,
          canvas: canvas,
        };

        await page.render(renderContext).promise;

        // Convert canvas to blob
        const imageBlob = await new Promise<Blob>((resolve) => {
          canvas.toBlob(
            (blob) => {
              resolve(blob!);
            },
            'image/jpeg',
            0.9,
          );
        });

        // Add to zip if multiple pages, otherwise download directly
        if (numPages > 1) {
          zip.file(
            `${fileName.replace('.pdf', '')}_page_${pageNum}.jpg`,
            imageBlob,
          );
        } else {
          const imageUrl = URL.createObjectURL(imageBlob);
          const link = document.createElement('a');
          link.href = imageUrl;
          link.download = `${fileName.replace('.pdf', '')}.jpg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(imageUrl);
        }
      }

      // If multiple pages, generate and download zip file
      if (numPages > 1) {
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const zipUrl = URL.createObjectURL(zipBlob);
        const link = document.createElement('a');
        link.href = zipUrl;
        link.download = `${fileName.replace('.pdf', '')}_images.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(zipUrl);
      }

      message.success(
        `${numPages} page${
          numPages > 1 ? 's' : ''
        } converted and downloaded successfully`,
      );
    } catch (error) {
      console.error('Error generating image:', error);
      message.error(
        'Failed to generate image. Please try downloading as PDF instead.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleMenuClick = async (key: string) => {
    if (key === 'image') {
      await handleDownloadImage();
    }
  };

  const menuItems: MenuProps['items'] = [
    {
      key: 'pdf',
      label: (
        <PDFDownloadLink
          document={pdfDocument}
          fileName={fileName}
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          Download as PDF
        </PDFDownloadLink>
      ),
      icon: <DownloadOutlined />,
      onClick: () => handleMenuClick('pdf'),
    },
    {
      key: 'image',
      label: 'Download as Image',
      icon: <PictureOutlined />,
      onClick: () => handleMenuClick('image'),
    },
  ];

  return (
    <Dropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      placement="bottomLeft"
    >
      <Button
        type={type}
        size={size}
        loading={loading}
        icon={icon ? <DownloadOutlined /> : undefined}
      >
        {buttonText}
      </Button>
    </Dropdown>
  );
};

export default PdfDownloadButton;
