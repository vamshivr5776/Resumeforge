import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportResumeToPDF(
  targetElementId: string = 'resume-export-document',
  filename: string = 'Resume.pdf'
): Promise<boolean> {
  // Try targeted element first, then fallback to master export container, preview document, or paper class
  let element = document.getElementById(targetElementId);
  if (!element) {
    element =
      document.getElementById('resume-export-document') ||
      document.getElementById('resume-document') ||
      document.querySelector('.resume-paper');
  }

  if (!element) {
    console.warn('Resume element not found in DOM, initiating browser print fallback');
    window.print();
    return false;
  }

  try {
    const canvas = await html2canvas(element as HTMLElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 850,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'letter',
    });

    const imgWidth = 215.9; // Standard Letter width (mm)
    const pageHeight = 279.4; // Standard Letter height (mm)
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pageHeight;

    while (heightLeft > 3) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
    return true;
  } catch (err) {
    console.warn('html2canvas rendering failed, opening browser print dialog:', err);
    window.print();
    return false;
  }
}
