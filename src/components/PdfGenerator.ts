import { jsPDF } from 'jspdf';
import { EXPERIMENTS_DATA } from '../data/experiments';
import { VIVA_QUESTIONS } from '../data/questions';

export function generateLabManualPDF(studentName: string, studentUsn: string): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const name = studentName.trim() || "STUDENT NAME";
  const usn = studentUsn.trim() || "1WT23CS000";

  // Margins & dimensions
  const pageWidth = doc.internal.pageSize.getWidth(); // A4: 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // A4: 297mm
  const leftMargin = 20;
  const contentWidth = pageWidth - 40;

  // Helper: Draw continuous elegant double borders for cover pages
  const drawBorder = () => {
    doc.setDrawColor(14, 116, 144); // Cyan-700
    doc.setLineWidth(0.8);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
    doc.setDrawColor(234, 179, 8); // Yellow-500 tint
    doc.setLineWidth(0.3);
    doc.rect(11.5, 11.5, pageWidth - 23, pageHeight - 23);
  };

  const drawHeaderFooter = (pageNum: number, totalPages: number, pageTitle: string) => {
    doc.setDrawColor(220, 225, 230);
    doc.setLineWidth(0.2);
    doc.line(leftMargin, 15, pageWidth - leftMargin, 15);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(110, 120, 130);
    doc.text("TECHNICAL WRITING USING LaTeX (BCSL456D) - VTU SCHEME", leftMargin, 12);
    doc.text(pageTitle, pageWidth - leftMargin, 12, { align: 'right' });

    doc.line(leftMargin, pageHeight - 15, pageWidth - leftMargin, pageHeight - 15);
    doc.text("Ghousia Institute of Technology for Women, Bangalore", leftMargin, pageHeight - 11);
    doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - leftMargin, pageHeight - 11, { align: 'right' });
  };

  // ==================== PAGE 1: COVER PAGE ====================
  drawBorder();

  // Institution Banner
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(14, 116, 144); // cyan-700
  doc.text("GHOUSIA INSTITUTE OF TECHNOLOGY", pageWidth / 2, 35, { align: 'center' });
  doc.text("FOR WOMEN", pageWidth / 2, 43, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(70, 80, 90);
  doc.text("Near Dairy Circle, Hosur Road, Bengaluru - 560029, Karnataka", pageWidth / 2, 50, { align: 'center' });
  doc.text("Affiliated to VTU, Belagavi, Recognized by Govt. of Karnataka & A.I.C.T.E.", pageWidth / 2, 55, { align: 'center' });

  // Divider
  doc.setDrawColor(14, 116, 144);
  doc.setLineWidth(0.5);
  doc.line(leftMargin, 62, pageWidth - leftMargin, 62);

  // Subject Title Card
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(30, 41, 59);
  doc.text("LABORATORY MANUAL & REPORT", pageWidth / 2, 80, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(14, 116, 144);
  doc.text("TECHNICAL WRITING USING LaTeX", pageWidth / 2, 95, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(234, 179, 8); // Gold-yellow accent
  doc.text("SUBJECT CODE: BCSL456D", pageWidth / 2, 108, { align: 'center' });

  // Course Details
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(51, 65, 85);
  doc.text("IV Semester - Bachelor of Engineering (B.E.)", pageWidth / 2, 125, { align: 'center' });
  doc.text("Computer Science & Engineering / Information Science & Engineering", pageWidth / 2, 131, { align: 'center' });
  doc.text("As per VTU 2022 Scheme Syllabus Guidelines", pageWidth / 2, 137, { align: 'center' });

  // Dynamic Student Info Box
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(25, 155, pageWidth - 50, 42, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(14, 116, 144);
  doc.text("CANDIDATE DOCKET", pageWidth / 2, 163, { align: 'center' });

  doc.setDrawColor(14, 116, 144);
  doc.setLineWidth(0.3);
  doc.line(60, 166, pageWidth - 60, 166);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text("STUDENT NAME:", 32, 174);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text(name.toUpperCase(), 75, 174);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(71, 85, 105);
  doc.text("REGISTER USN:", 32, 181);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text(usn.toUpperCase(), 75, 181);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(71, 85, 105);
  doc.text("ACADEMIC YEAR:", 32, 188);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text("2024 - 2025", 75, 188);

  // Instructor Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(14, 116, 144);
  doc.text("STAFF INCHARGE", pageWidth / 2, 215, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text("Dr. NAVEED M.Tech., Ph.D.", pageWidth / 2, 223, { align: 'center' });
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("Assistant Professor, Department of Computer Science & Engineering", pageWidth / 2, 228, { align: 'center' });

  // Verification Row at bottom
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("Checked By: ___________________", 30, 260);
  doc.text("Signature & Date: ___________________", pageWidth - 30, 260, { align: 'right' });


  // ==================== PAGE 2: SYLLABUS DIRECTORY ====================
  doc.addPage();
  const PAGE_TOTAL = 5;
  drawHeaderFooter(2, PAGE_TOTAL, "LABORATORY SYLLABUS DISCLOSURE");

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(14, 116, 144);
  doc.text("COURSE SYLLABUS & SCHEME DETAILS", leftMargin, 28);

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(leftMargin, 31, pageWidth - leftMargin, 31);

  // Objectives Statement
  doc.setFillColor(248, 250, 252);
  doc.rect(leftMargin, 35, contentWidth, 32, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text("Technical Writing using LaTeX Objectives:", leftMargin + 5, 41);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text("- Introduce the basic syntax and structures of the LaTeX scripting engine.", leftMargin + 8, 47);
  doc.text("- Empower students to structure professional academic papers, journals, tables, and images.", leftMargin + 8, 52);
  doc.text("- Teach typesetting mathematical formulas, logic theorems, tick trees, and pseudocodes.", leftMargin + 8, 57);
  doc.text("- Build robust BibTeX bibliographies and citation references.", leftMargin + 8, 62);

  // List of Experiments Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(14, 116, 144);
  doc.text("LIST OF CURRICULUM EXPERIMENTS", leftMargin, 76);

  // Render Table of Experiments
  let startY = 82;
  doc.setLineWidth(0.1);
  doc.setDrawColor(200, 210, 220);

  // Draw Headers
  doc.setFillColor(14, 116, 144);
  doc.rect(leftMargin, startY, contentWidth, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text("Expt ID", leftMargin + 3, startY + 5.5);
  doc.text("Experiment Practical Title", leftMargin + 22, startY + 5.5);
  doc.text("Focus Packages", pageWidth - leftMargin - 35, startY + 5.5);

  startY += 8;

  // Render list of experiments in a neat tabular index
  EXPERIMENTS_DATA.forEach((ex, idx) => {
    // Alternate grid fills
    if (idx % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(leftMargin, startY, contentWidth, 11, 'F');
    }
    
    doc.setDrawColor(241, 245, 249);
    doc.rect(leftMargin, startY, contentWidth, 11, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(`Expt-${String(ex.number).padStart(2, '0')}`, leftMargin + 3, startY + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(ex.title, leftMargin + 22, startY + 7);

    doc.setFont('helvetica', 'oblique');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(ex.packages.join(', '), pageWidth - leftMargin - 35, startY + 7);

    startY += 11;
  });


  // ==================== PAGE 3: EXPERIMENT SAMPLE TEMPLATES ====================
  doc.addPage();
  drawHeaderFooter(3, PAGE_TOTAL, "PRACTICAL LAB WORK CODES");

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(14, 116, 144);
  doc.text("SELECTED LaTeX SOURCE WORKCODES", leftMargin, 28);

  doc.setDrawColor(226, 232, 240);
  doc.line(leftMargin, 31, pageWidth - leftMargin, 31);

  // Highlight Expt 1 and Expt 7
  let currentY = 36;
  const renderExptInPdf = (exNo: number) => {
    const ex = EXPERIMENTS_DATA.find(e => e.number === exNo);
    if (!ex) return;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text(`Experiment ${ex.number}: ${ex.title}`, leftMargin, currentY);
    currentY += 5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text("Aim: ", leftMargin, currentY);
    
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    const splitAim = doc.splitTextToSize(ex.aim, contentWidth - 10);
    doc.text(splitAim, leftMargin + 10, currentY);
    currentY += (splitAim.length * 4) + 2;

    // Code block background
    doc.setDrawColor(220, 225, 230);
    doc.setFillColor(250, 251, 252);
    
    // Grab partial snippet to showcase structure clearly
    const rawCode = ex.code
      .replace("[STUDENT_NAME]", name)
      .replace("[STUDENT_USN]", usn);
    const snippetLines = rawCode.split('\n').slice(0, 18).join('\n') + "\n\n  % [Remaining code structure compiled successfully...]";
    const splitCode = doc.splitTextToSize(snippetLines, contentWidth - 12);
    
    const blockHeight = (splitCode.length * 3.3) + 8;
    doc.rect(leftMargin, currentY, contentWidth, blockHeight, 'FD');

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(14, 116, 144);
    doc.text(splitCode, leftMargin + 6, currentY + 6);
    currentY += blockHeight + 10;
  };

  renderExptInPdf(1);
  renderExptInPdf(7);


  // ==================== PAGE 4: VIVA PRACTICE SUITE PAGE 1 ====================
  doc.addPage();
  drawHeaderFooter(4, PAGE_TOTAL, "VIVA-VOCE BOOTCAMP EXAM STUDY");

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(14, 116, 144);
  doc.text("HIGH-YIELD PRACTICE QUESTIONS & ANSWERS", leftMargin, 28);

  doc.setDrawColor(226, 232, 240);
  doc.line(leftMargin, 31, pageWidth - leftMargin, 31);

  let qY = 36;
  const selectedIndices = [0, 3, 13, 14, 19, 21, 29]; // Mix of high quality Q&A
  selectedIndices.forEach((idx) => {
    const qRecord = VIVA_QUESTIONS[idx];
    if (!qRecord) return;

    // Estimate height
    const splitQ = doc.splitTextToSize(`Q: ${qRecord.question}`, contentWidth - 5);
    const splitA = doc.splitTextToSize(`A: ${qRecord.answer}`, contentWidth - 10);
    
    const blockHeight = (splitQ.length * 4) + (splitA.length * 3.8) + 6;
    
    // Container card
    doc.setDrawColor(241, 245, 249);
    doc.setFillColor(248, 250, 252);
    doc.rect(leftMargin, qY, contentWidth, blockHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(14, 116, 144); // Question CYAN
    doc.text(splitQ, leftMargin + 4, qY + 4.5);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85); // Answer text
    doc.text(splitA, leftMargin + 6, qY + 4.5 + (splitQ.length * 4) + 1);

    qY += blockHeight + 5;
  });


  // ==================== PAGE 5: VIVA PRACTICE SUITE PAGE 2 ====================
  doc.addPage();
  drawHeaderFooter(5, PAGE_TOTAL, "VIVA-VOCE EXAM PREPARATION");

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(14, 116, 144);
  doc.text("VIVA QUESTIONS (CONTINUED)", leftMargin, 28);

  doc.setDrawColor(226, 232, 240);
  doc.line(leftMargin, 31, pageWidth - leftMargin, 31);

  let qRefY = 36;
  const remainingIndices = [22, 24, 28, 30, 33];
  remainingIndices.forEach((idx) => {
    const qRecord = VIVA_QUESTIONS[idx];
    if (!qRecord) return;

    const splitQ = doc.splitTextToSize(`Q: ${qRecord.question}`, contentWidth - 5);
    const splitA = doc.splitTextToSize(`A: ${qRecord.answer}`, contentWidth - 10);
    
    const blockHeight = (splitQ.length * 4) + (splitA.length * 4) + 6;
    
    doc.setDrawColor(241, 245, 249);
    doc.setFillColor(248, 250, 252);
    doc.rect(leftMargin, qRefY, contentWidth, blockHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(14, 116, 144);
    doc.text(splitQ, leftMargin + 4, qRefY + 4.5);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(splitA, leftMargin + 6, qRefY + 4.5 + (splitQ.length * 4) + 1);

    qRefY += blockHeight + 5;
  });

  // Verification Box at footer
  doc.setDrawColor(14, 116, 144);
  doc.setFillColor(248, 250, 252);
  doc.rect(leftMargin, qRefY + 5, contentWidth, 30, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(14, 116, 144);
  doc.text("ACADEMIC ATTESTATION & RATINGS", leftMargin + 5, qRefY + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text("I hereby certify that this documentation has completed standard evaluations.", leftMargin + 5, qRefY + 16);
  doc.text("Marks Obtained out of 50: ____________", leftMargin + 5, qRefY + 21);

  doc.text("Evaluator Signature: _______________", pageWidth - leftMargin - 55, qRefY + 21);

  // Trigger Save
  doc.save(`LaTeX_LabManual_BCSL456D_${usn.toUpperCase()}.pdf`);
}
