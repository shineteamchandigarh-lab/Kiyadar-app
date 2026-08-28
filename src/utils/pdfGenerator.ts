import jsPDF from 'jspdf';
import { PaymentRecord, TenantProfile, LandlordProfile, RentCycleRecord, CurrencyCode } from '../types';

export const formatCurrency = (amount: number, currency: CurrencyCode = 'USD'): string => {
  const symbols: Record<CurrencyCode, string> = {
    USD: '$',
    INR: '₹',
    EUR: '€',
    GBP: '£',
    CAD: 'CA$',
    AUD: 'AU$',
  };
  const sym = symbols[currency] || '$';
  return `${sym}${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
};

export const generateRentReceiptPDF = (
  payment: PaymentRecord,
  cycle: RentCycleRecord,
  tenant: TenantProfile,
  landlord: LandlordProfile
): jsPDF => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const currency = landlord.currency || 'USD';
  const primaryColor = [15, 23, 42]; // Slate 900
  const accentColor = [16, 185, 129]; // Emerald 500
  const lightBg = [248, 250, 252]; // Slate 50
  const textDark = [30, 41, 59];
  const textMuted = [100, 116, 139];

  // Header Banner
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 36, 'F');

  // App / Brand Name
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('RENT RECEIPT', 14, 18);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`${landlord.businessName || 'Property Management'}`, 14, 25);
  doc.text(`Issued On: ${payment.paymentDate} | Receipt #${payment.receiptNumber}`, 14, 30);

  // Status Badge in Header
  const isFull = cycle.balanceDue <= 0;
  doc.setFillColor(isFull ? accentColor[0] : 234, isFull ? accentColor[1] : 179, isFull ? accentColor[2] : 8);
  doc.roundedRect(150, 10, 46, 16, 2, 2, 'F');
  doc.setTextColor(isFull ? 255 : 30, isFull ? 255 : 41, isFull ? 255 : 59);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(isFull ? 'PAID IN FULL' : 'PARTIAL PAYMENT', 173, 20, { align: 'center' });

  // Two Column Details: Landlord Info vs Tenant Info
  let y = 48;

  // Landlord Box
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(14, y, 86, 42, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, y, 86, 42, 2, 2, 'S');

  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('ISSUED BY (LANDLORD)', 18, y + 7);

  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(landlord.name, 18, y + 14);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.text(landlord.businessName, 18, y + 20);
  doc.text(landlord.email, 18, y + 26);
  doc.text(landlord.phone, 18, y + 32);
  doc.text(landlord.address.substring(0, 45), 18, y + 38);

  // Tenant Box
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(110, y, 86, 42, 2, 2, 'F');
  doc.roundedRect(110, y, 86, 42, 2, 2, 'S');

  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('TENANT & UNIT DETAILS', 114, y + 7);

  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(tenant.name, 114, y + 14);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.text(`Unit: ${tenant.unitNumber} (${tenant.propertyName})`, 114, y + 20);
  doc.text(`Address: ${tenant.propertyAddress.substring(0, 38)}`, 114, y + 26);
  doc.text(`Email: ${tenant.email}`, 114, y + 32);
  doc.text(`Phone: ${tenant.phone}`, 114, y + 38);

  // Payment Breakdown Table
  y = 100;
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Payment Breakdown', 14, y);

  y += 6;
  // Table Header
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y, 182, 9, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.line(14, y + 9, 196, y + 9);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(71, 85, 105);
  doc.text('Description', 18, y + 6);
  doc.text('Billing Period', 95, y + 6);
  doc.text('Due Date', 140, y + 6);
  doc.text('Amount', 190, y + 6, { align: 'right' });

  // Row
  y += 9;
  doc.setFillColor(255, 255, 255);
  doc.rect(14, y, 182, 12, 'F');
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text(`Monthly Rent - ${tenant.unitNumber}`, 18, y + 7);
  doc.text(cycle.monthName, 95, y + 7);
  doc.text(cycle.dueDate, 140, y + 7);
  doc.text(formatCurrency(cycle.totalDue, currency), 190, y + 7, { align: 'right' });

  // Calculation Summary Box
  y += 18;
  const summaryX = 110;
  const summaryWidth = 86;

  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(summaryX, y, summaryWidth, 48, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(summaryX, y, summaryWidth, 48, 2, 2, 'S');

  let rowY = y + 8;
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Total Rent Due:', summaryX + 6, rowY);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text(formatCurrency(cycle.totalDue, currency), summaryX + summaryWidth - 6, rowY, { align: 'right' });

  rowY += 8;
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Amount Paid (This Transaction):', summaryX + 6, rowY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 185, 129);
  doc.text(formatCurrency(payment.amount, currency), summaryX + summaryWidth - 6, rowY, { align: 'right' });

  rowY += 8;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Cumulative Paid to Date:', summaryX + 6, rowY);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text(formatCurrency(cycle.amountPaid, currency), summaryX + summaryWidth - 6, rowY, { align: 'right' });

  rowY += 8;
  doc.setDrawColor(203, 213, 225);
  doc.line(summaryX + 4, rowY - 2, summaryX + summaryWidth - 4, rowY - 2);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(cycle.balanceDue > 0 ? 220 : 16, cycle.balanceDue > 0 ? 38 : 185, cycle.balanceDue > 0 ? 38 : 129);
  doc.text('Remaining Balance Due:', summaryX + 6, rowY + 4);
  doc.text(formatCurrency(cycle.balanceDue, currency), summaryX + summaryWidth - 6, rowY + 4, { align: 'right' });

  // Payment Transaction Details (Left side)
  const leftX = 14;
  const leftWidth = 86;
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(leftX, y, leftWidth, 48, 2, 2, 'F');
  doc.roundedRect(leftX, y, leftWidth, 48, 2, 2, 'S');

  let leftRowY = y + 7;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('TRANSACTION VERIFICATION', leftX + 5, leftRowY);

  leftRowY += 7;
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Payment Mode:', leftX + 5, leftRowY);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont('helvetica', 'bold');
  doc.text(payment.paymentMethod.replace('_', ' ').toUpperCase(), leftX + 35, leftRowY);

  leftRowY += 7;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Reference / UTR:', leftX + 5, leftRowY);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text(payment.transactionRef.substring(0, 22), leftX + 35, leftRowY);

  leftRowY += 7;
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Paid By:', leftX + 5, leftRowY);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text(payment.paidBy, leftX + 35, leftRowY);

  leftRowY += 7;
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('Notes:', leftX + 5, leftRowY);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text((payment.notes || 'Online Payment').substring(0, 28), leftX + 35, leftRowY);

  // Footer & Signature Area
  y = 185;
  doc.setDrawColor(226, 232, 240);
  doc.line(14, y, 196, y);

  y += 12;
  // Stamp / QR code simulator box
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, y, 40, 40, 2, 2, 'FD');
  doc.setFontSize(7.5);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text('[ VERIFIED ]', 34, y + 16, { align: 'center' });
  doc.text('Digitally Signed', 34, y + 22, { align: 'center' });
  doc.text(`ID: ${payment.receiptNumber}`, 34, y + 28, { align: 'center' });

  // Signature lines
  const sigX = 130;
  doc.line(sigX, y + 28, 196, y + 28);
  doc.setFontSize(8.5);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('Authorized Signatory', sigX + 10, y + 33);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text(landlord.businessName, sigX + 10, y + 38);

  // Security notice at bottom
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'This is a computer-generated official rent receipt. No physical signature required. Questions? Contact ' + landlord.email,
    105,
    285,
    { align: 'center' }
  );

  return doc;
};

export const generateMonthlyReportPDF = (
  monthName: string,
  cycles: RentCycleRecord[],
  tenants: TenantProfile[],
  landlord: LandlordProfile
): jsPDF => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const currency = landlord.currency || 'USD';
  const totalExpected = cycles.reduce((sum, c) => sum + c.totalDue, 0);
  const totalCollected = cycles.reduce((sum, c) => sum + c.amountPaid, 0);
  const totalOutstanding = cycles.reduce((sum, c) => sum + c.balanceDue, 0);
  const collectionRate = totalExpected > 0 ? Math.round((totalCollected / totalExpected) * 100) : 0;

  // Header Banner
  doc.setFillColor(15, 23, 42); // Slate 900
  doc.rect(0, 0, 210, 36, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('RENT ROLL & REVENUE REPORT', 14, 18);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`${landlord.businessName} | Period: ${monthName}`, 14, 25);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { dateStyle: 'medium' })}`, 14, 30);

  // Metric Cards
  let y = 46;
  const cardWidth = 42;
  const cardHeight = 22;

  const metrics = [
    { label: 'Total Expected', val: formatCurrency(totalExpected, currency), color: [71, 85, 105] },
    { label: 'Collected', val: formatCurrency(totalCollected, currency), color: [16, 185, 129] },
    { label: 'Outstanding', val: formatCurrency(totalOutstanding, currency), color: [239, 68, 68] },
    { label: 'Collection Rate', val: `${collectionRate}%`, color: [59, 130, 246] },
  ];

  metrics.forEach((m, idx) => {
    const x = 14 + idx * (cardWidth + 4.5);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(x, y, cardWidth, cardHeight, 2, 2, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(x, y, cardWidth, cardHeight, 2, 2, 'S');

    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(m.label, x + 4, y + 7);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(m.color[0], m.color[1], m.color[2]);
    doc.text(m.val, x + 4, y + 16);
  });

  // Table Header
  y = 78;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(`Tenant Breakdown (${cycles.length} Units)`, 14, y);

  y += 6;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y, 182, 8, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.line(14, y + 8, 196, y + 8);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(71, 85, 105);
  doc.text('Tenant / Unit', 18, y + 5.5);
  doc.text('Property', 65, y + 5.5);
  doc.text('Due Date', 105, y + 5.5);
  doc.text('Total Due', 132, y + 5.5, { align: 'right' });
  doc.text('Paid', 158, y + 5.5, { align: 'right' });
  doc.text('Balance', 180, y + 5.5, { align: 'right' });
  doc.text('Status', 194, y + 5.5, { align: 'right' });

  // Rows
  y += 8;
  doc.setFont('helvetica', 'normal');

  cycles.forEach((c) => {
    const t = tenants.find((item) => item.id === c.tenantId);
    const tenantName = t ? t.name : 'Unknown';
    const unit = t ? t.unitNumber : '-';
    const propName = t ? t.propertyName : '-';

    doc.setFillColor(255, 255, 255);
    doc.rect(14, y, 182, 10, 'F');
    doc.setDrawColor(241, 245, 249);
    doc.line(14, y + 10, 196, y + 10);

    doc.setFontSize(8);
    doc.setTextColor(30, 41, 59);
    doc.text(`${tenantName} (${unit})`, 18, y + 6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(propName.substring(0, 20), 65, y + 6.5);
    doc.text(c.dueDate, 105, y + 6.5);

    doc.setTextColor(30, 41, 59);
    doc.text(formatCurrency(c.totalDue, currency), 132, y + 6.5, { align: 'right' });

    doc.setTextColor(16, 185, 129);
    doc.text(formatCurrency(c.amountPaid, currency), 158, y + 6.5, { align: 'right' });

    doc.setTextColor(c.balanceDue > 0 ? 239 : 100, c.balanceDue > 0 ? 68 : 116, c.balanceDue > 0 ? 68 : 139);
    doc.text(formatCurrency(c.balanceDue, currency), 180, y + 6.5, { align: 'right' });

    // Status text
    const statusLabel = c.status.toUpperCase();
    doc.setFont('helvetica', 'bold');
    doc.text(statusLabel, 194, y + 6.5, { align: 'right' });
    doc.setFont('helvetica', 'normal');

    y += 10;
  });

  // Totals Row
  y += 4;
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(14, y, 182, 10, 1, 1, 'F');
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('TOTALS', 18, y + 6.5);
  doc.text(formatCurrency(totalExpected, currency), 132, y + 6.5, { align: 'right' });
  doc.setTextColor(16, 185, 129);
  doc.text(formatCurrency(totalCollected, currency), 158, y + 6.5, { align: 'right' });
  doc.setTextColor(totalOutstanding > 0 ? 239 : 15, totalOutstanding > 0 ? 68 : 23, totalOutstanding > 0 ? 68 : 42);
  doc.text(formatCurrency(totalOutstanding, currency), 180, y + 6.5, { align: 'right' });

  // Footer Note
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(`Confidential Financial Statement - ${landlord.businessName}`, 105, 285, { align: 'center' });

  return doc;
};

export const exportToCSV = (
  cycles: RentCycleRecord[],
  tenants: TenantProfile[],
  currency: CurrencyCode
): void => {
  const headers = ['Tenant Name', 'Unit', 'Property', 'Month', 'Due Date', 'Total Due', 'Amount Paid', 'Balance Due', 'Status', 'Last Payment Date'];
  const rows = cycles.map((c) => {
    const t = tenants.find((item) => item.id === c.tenantId);
    return [
      `"${t?.name || 'Unknown'}"`,
      `"${t?.unitNumber || ''}"`,
      `"${t?.propertyName || ''}"`,
      `"${c.monthName}"`,
      `"${c.dueDate}"`,
      c.totalDue,
      c.amountPaid,
      c.balanceDue,
      `"${c.status.toUpperCase()}"`,
      `"${c.lastPaymentDate || 'N/A'}"`,
    ];
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `rent_report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
