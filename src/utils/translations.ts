/**
 * Comprehensive Hindi (Primary) & English Localization Dictionary
 * Designed with authentic Indian housing, rental agreement, and UPI terminology
 */

export type AppLanguage = 'hi' | 'en';

export const TRANSLATIONS = {
  hi: {
    // App Header & Branding
    appName: 'किरायानामा',
    appSubtitle: 'भारत का भरोसेमंद रेंट व एग्रीमेंट मैनेजर',
    brandTagline: 'मकान-मालिक व किरायेदार का सच्चा साथी',
    languageToggle: 'हिन्दी',
    english: 'English',
    hindi: 'हिन्दी',
    verifiedStamp: '100% कानूनी रूप से वैध',
    
    // Navigation & Primary Tabs
    navHome: 'होम',
    navLandlord: 'मकान-मालिक',
    navTenant: 'किरायेदार',
    navRent: 'किराया व बकाया',
    navPayments: 'भुगतान व रसीदें',
    navAgreement: 'किरायानामा (एग्रीमेंट)',
    navNotifications: 'सूचनाएं व अलर्ट',
    navProfile: 'प्रोफ़ाइल व खाता',
    navSettings: 'सेटिंग्स व भाषा',
    navSuperAdmin: 'सुपर एडमिन',
    navCustomerCare: 'ग्राहक सहायता',

    // Role Switcher / Identities
    roleLandlord: 'मकान-मालिक (Landlord)',
    roleTenant: 'किरायेदार (Tenant)',
    roleSuperAdmin: 'सुपर एडमिन (Root)',
    roleCustomerCare: 'हेल्पडेस्क (Customer Care)',
    switchRole: 'रोल बदलें / लॉगिन',

    // Actions & Buttons
    btnPayNow: 'तुरंत UPI से भुगतान करें',
    btnShare: 'शेयर करें',
    btnShareWhatsapp: 'व्हाट्सएप पर भेजें',
    btnShareSms: 'SMS संदेश भेजें',
    btnShareEmail: 'ईमेल करें',
    btnShareBluetooth: 'ब्लूटूथ / नज़दीकी शेयर',
    btnCopyLink: 'लिंक कॉपी करें',
    btnDownloadReceipt: 'रसीद डाउनलोड करें',
    btnDownloadAgreement: 'किरायानामा डाउनलोड (PDF)',
    btnPrint: 'प्रिंट निकालें',
    btnSignAadhaar: 'आधार ई-साइन करें (e-Sign)',
    btnAddTenant: 'नया किरायेदार जोड़ें',
    btnSendNotice: 'किराया वृद्धि नोटिस जारी करें',
    btnSendReminder: 'किराया रिमाइंडर भेजें',
    btnViewDetails: 'विवरण देखें',
    btnResolve: 'समाधान करें',
    btnCancel: 'रद्द करें',
    btnSave: 'सुरक्षित करें',

    // Statuses
    statusPaid: 'भुगतान सफल',
    statusDue: 'किराया बकाया',
    statusOverdue: 'समय सीमा समाप्त (विलंबित)',
    statusPartial: 'आंशिक भुगतान',
    statusActive: 'सक्रिय लीज',
    statusNotice: 'नोटिस अवधि में',
    statusVerified: 'आधार सत्यापित',
    statusPending: 'सत्यापन लंबित',
    statusEscalated: 'उच्चाधिकारी को प्रेषित',
    statusResolved: 'निस्तारित',

    // Landlord Dashboard Specifics
    landlordOverviewTitle: 'मकान-मालिक डैशबोर्ड',
    totalProperties: 'कुल संपत्तियां / मकान',
    activeTenants: 'सक्रिय किरायेदार',
    monthlyCollection: 'इस माह की कुल वसूली',
    pendingDues: 'कुल बकाया राशि',
    propertyList: 'मेरी संपत्तियों की सूची',
    tenantList: 'किरायेदारों की सूची',
    rentIncreaseManager: 'किराया संशोधन (वृद्धि) प्रबंधन',
    financialReports: 'आय-व्यय व वित्तीय रिपोर्ट',
    bankAndUpiSettings: 'बैंक खाता व UPI VPA सेटिंग्स',

    // Tenant Dashboard Specifics
    tenantOverviewTitle: 'किरायेदार मोबाइल पोर्टल',
    currentRentDue: 'वर्तमान माह का किराया',
    dueDateLabel: 'भुगतान की अंतिम तिथि',
    rentBreakdown: 'किराये का पूर्ण विवरण',
    baseRent: 'मूल मासिक किराया',
    maintenanceFee: 'सोसाइटी / रख-रखाव शुल्क',
    electricityWater: 'बिजली व पानी मीटर शुल्क',
    securityDeposit: 'जमा सुरक्षा राशि (Security)',
    rentReceiptsHistory: 'किराया रसीदें व HRA क्लेम हिस्ट्री',
    hraTaxClaimNotice: 'आयकर धारा 10(13A) के तहत HRA छूट हेतु मान्य रसीद',
    upiPayOptions: 'लोकप्रिय UPI ऍप्स से 1-क्लिक भुगतान',

    // Rental Agreement (किरायानामा) Specifics
    agreementTitle: 'आधिकारिक ई-स्टाम्प किरायानामा',
    estampCertificate: 'ई-स्टाम्प प्रमाणपत्र',
    certificateNo: 'प्रमाणपत्र संख्या',
    stampDutyPaid: 'स्टाम्प शुल्क भुगतान',
    firstParty: 'प्रथम पक्ष (मकान-मालिक / Lessor)',
    secondParty: 'द्वितीय पक्ष (किरायेदार / Lessee)',
    propertyDescription: 'किराये पर दी गई संपत्ति का विवरण',
    leaseTenure: 'अनुबंध अवधि (11 माह)',
    lockInPeriod: 'लॉक-इन अवधि (3 माह)',
    noticePeriod: 'खाली करने का नोटिस (1 माह)',
    landlordSignature: 'मकान-मालिक के डिजिटल हस्ताक्षर',
    tenantSignature: 'किरायेदार के डिजिटल हस्ताक्षर',
    witnessDetails: 'साक्षियों के विवरण व अंगूठा निशान',

    // Notifications & Reminders
    notifTitle: 'सूचनाएं, अलर्ट व व्हाट्सएप्प संदेश',
    sendRentSlipWhatsapp: 'व्हाट्सएप पर किराया पर्ची साझा करें',
    sendHikeNotice: 'किराया वृद्धि का 30-दिवसीय वैधानिक नोटिस',
    
    // Support & Helpdesk
    supportTitle: 'कस्टमर केयर हेल्पडेस्क व शिकायत निवारण',
    registeredCareLine: 'पंजीकृत कस्टमर केयर नंबर: +91 98727 22722',
    escalatedTickets: 'सुपर एडमिन को प्रेषित विवाद',

    // Common Legal & Indian housing terms
    pincode: 'पिन कोड',
    aadhaarNo: 'आधार संख्या',
    panNo: 'पैन कार्ड संख्या (HRA हेतु)',
    bankIfsc: 'बैंक IFSC कोड',
    upiId: 'UPI आईडी / VPA',
    dateLabel: 'दिनांक (DD/MM/YYYY)',
    currencyInr: 'भारतीय रुपये (₹)',
  },

  en: {
    // App Header & Branding
    appName: 'RentFlow India',
    appSubtitle: "India's Trusted Rent & Agreement Manager",
    brandTagline: 'Empowering Landlords & Tenants across India',
    languageToggle: 'English',
    english: 'English',
    hindi: 'हिन्दी',
    verifiedStamp: '100% Legally Valid in India',

    // Navigation & Primary Tabs
    navHome: 'Home',
    navLandlord: 'Landlord',
    navTenant: 'Tenant',
    navRent: 'Rent & Dues',
    navPayments: 'Payments & Receipts',
    navAgreement: 'Rental Agreement',
    navNotifications: 'Notifications & Alerts',
    navProfile: 'Profile & Bank',
    navSettings: 'Settings & Language',
    navSuperAdmin: 'Super Admin',
    navCustomerCare: 'Customer Care',

    // Role Switcher / Identities
    roleLandlord: 'Landlord Portal',
    roleTenant: 'Tenant Mobile',
    roleSuperAdmin: 'Super Admin (Root)',
    roleCustomerCare: 'Customer Care Desk',
    switchRole: 'Switch Role / Login',

    // Actions & Buttons
    btnPayNow: 'Pay Instantly via UPI',
    btnShare: 'Share',
    btnShareWhatsapp: 'Send via WhatsApp',
    btnShareSms: 'Send SMS',
    btnShareEmail: 'Send Email',
    btnShareBluetooth: 'Bluetooth / Nearby Share',
    btnCopyLink: 'Copy Link / Text',
    btnDownloadReceipt: 'Download Receipt',
    btnDownloadAgreement: 'Download Agreement (PDF)',
    btnPrint: 'Print Document',
    btnSignAadhaar: 'Aadhaar e-Sign',
    btnAddTenant: 'Add New Tenant',
    btnSendNotice: 'Issue Rent Hike Notice',
    btnSendReminder: 'Send Rent Reminder',
    btnViewDetails: 'View Details',
    btnResolve: 'Resolve Ticket',
    btnCancel: 'Cancel',
    btnSave: 'Save Changes',

    // Statuses
    statusPaid: 'Payment Successful',
    statusDue: 'Rent Due',
    statusOverdue: 'Overdue / Delayed',
    statusPartial: 'Partially Paid',
    statusActive: 'Active Lease',
    statusNotice: 'On Notice Period',
    statusVerified: 'Aadhaar Verified',
    statusPending: 'Verification Pending',
    statusEscalated: 'Escalated to Super Admin',
    statusResolved: 'Resolved',

    // Landlord Dashboard Specifics
    landlordOverviewTitle: 'Landlord Property Dashboard',
    totalProperties: 'Total Properties / Units',
    activeTenants: 'Active Tenants',
    monthlyCollection: 'This Month Total Collection',
    pendingDues: 'Total Pending Dues',
    propertyList: 'My Properties Roster',
    tenantList: 'Active Tenants Directory',
    rentIncreaseManager: 'Rent Revision & Hike Manager',
    financialReports: 'Income & Financial Reports',
    bankAndUpiSettings: 'Bank Account & UPI VPA Settings',

    // Tenant Dashboard Specifics
    tenantOverviewTitle: 'Tenant Mobile Portal',
    currentRentDue: 'Current Month Rent Due',
    dueDateLabel: 'Payment Due Date',
    rentBreakdown: 'Complete Rent Breakdown',
    baseRent: 'Base Monthly Rent',
    maintenanceFee: 'Society Maintenance Fee',
    electricityWater: 'Electricity & Water Meter Charges',
    securityDeposit: 'Security Deposit Held',
    rentReceiptsHistory: 'Rent Receipts & HRA Claim History',
    hraTaxClaimNotice: 'Valid Rent Receipt for IT Act Sec 10(13A) HRA Exemption',
    upiPayOptions: '1-Click Instant UPI Payment',

    // Rental Agreement Specifics
    agreementTitle: 'Official E-Stamp Rental Agreement',
    estampCertificate: 'e-Stamp Certificate',
    certificateNo: 'Certificate Number',
    stampDutyPaid: 'Stamp Duty Paid',
    firstParty: 'First Party (Landlord / Lessor)',
    secondParty: 'Second Party (Tenant / Lessee)',
    propertyDescription: 'Tenanted Property Description',
    leaseTenure: 'Tenure of Lease (11 Months)',
    lockInPeriod: 'Lock-in Period (3 Months)',
    noticePeriod: 'Notice Period to Vacate (1 Month)',
    landlordSignature: 'Landlord Digital Signature',
    tenantSignature: 'Tenant Digital Signature',
    witnessDetails: 'Witness Details & Thumb Impression',

    // Notifications & Reminders
    notifTitle: 'Notifications, Alerts & WhatsApp Dispatches',
    sendRentSlipWhatsapp: 'Share Rent Slip on WhatsApp',
    sendHikeNotice: '30-Day Legal Rent Hike Notice',

    // Support & Helpdesk
    supportTitle: 'Customer Care Helpdesk & Grievance Cell',
    registeredCareLine: 'Registered Care Line: +91 98727 22722',
    escalatedTickets: 'Escalated Disputes',

    // Common Legal & Indian housing terms
    pincode: 'PIN Code',
    aadhaarNo: 'Aadhaar Number',
    panNo: 'PAN Card Number (For HRA)',
    bankIfsc: 'Bank IFSC Code',
    upiId: 'UPI ID / VPA',
    dateLabel: 'Date (DD/MM/YYYY)',
    currencyInr: 'Indian Rupees (₹)',
  },
};

export function getTranslation(lang: AppLanguage, key: keyof typeof TRANSLATIONS['hi']): string {
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['hi'][key] || key;
}
