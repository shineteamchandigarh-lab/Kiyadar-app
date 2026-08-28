export type UserRole = 'super_admin' | 'customer_care' | 'landlord' | 'tenant' | 'property_manager' | 'auditor';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';

export type AppLanguage = 'hi' | 'en';

export interface RentalAgreement {
  id: string;
  agreementNumber: string; // e.g. "DL-STAMP-2026-89472"
  tenantId: string;
  tenantName: string;
  tenantFatherName?: string;
  tenantAadhaar: string; // "XXXX-XXXX-4829"
  tenantPhone: string;
  tenantPermanentAddress?: string;
  landlordId: string;
  landlordName: string;
  landlordFatherName?: string;
  landlordAadhaar: string;
  landlordPan: string;
  landlordPhone: string;
  landlordAddress: string;
  propertyName: string;
  propertyAddress: string;
  unitNumber: string;
  monthlyRent: number;
  securityDeposit: number;
  maintenanceCharges: number;
  electricityRatePerUnit?: number;
  waterChargesMonthly?: number;
  leaseStartDate: string; // "2026-08-01"
  leaseEndDate: string; // "2027-07-31" (11 months)
  tenureMonths: number; // 11
  lockInMonths: number; // 3
  noticePeriodDays: number; // 30
  annualHikePercent: number; // 10%
  stampDutyAmount: number; // ₹100 or ₹500
  eStampCertificateNo: string; // "IN-DL98472918472910U"
  eStampDate: string; // "28/08/2026"
  stateJurisdiction: string; // "Government of NCT of Delhi" | "Government of Maharashtra" | "Government of Karnataka"
  status: 'active' | 'draft' | 'pending_esign' | 'expired' | 'terminated';
  landlordSignedAt?: string;
  tenantSignedAt?: string;
  isAadhaarSigned: boolean;
  notarySealVerified: boolean;
  clauses?: string[];
}

export interface BankDetails {
  upiId: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  ifscCode?: string;
  routingNumber?: string;
  swiftCode?: string;
  qrCodeUrl?: string;
  instructions?: string;
}

export interface SuperAdminProfile {
  id: string;
  name: string;
  email: string;
  phone: string; // Registered Super Admin Mobile: 9872722722
  role: 'super_admin';
  avatarUrl?: string;
  title: string;
  lastLogin: string;
  sessionExpiry: string;
  ipAddress: string;
  twoFactorEnabled: boolean;
  securityLevel: 'MAXIMUM_ROOT' | 'ELEVATED' | 'STANDARD';
  registeredCustomerCareMobile: string; // "9872722722"
}

export interface CustomerCareProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer_care';
  avatarUrl?: string;
  badgeId: string;
  department: string;
  assignedQueues: string[];
  resolvedTicketsCount: number;
  activeTicketsCount: number;
  status: 'online' | 'busy' | 'offline';
  lastActive: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  createdByUserId?: string;
  createdByRole: 'tenant' | 'landlord' | 'customer_care';
  createdByName: string;
  createdByPhone?: string;
  propertyName?: string;
  unitNumber?: string;
  category: 'payment_issue' | 'payment_gateway' | 'upi_reconciliation' | 'rent_dispute' | 'maintenance' | 'kyc_verification' | 'lease_agreement' | 'general_inquiry' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'waiting_user' | 'resolved' | 'escalated_to_admin' | 'closed';
  subject: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string; // customer care agent name/id
  assignedToAgentId?: string;
  assignedToAgentName?: string;
  resolutionNotes?: string;
  messages: {
    id: string;
    senderName: string;
    senderRole: UserRole;
    timestamp: string;
    text: string;
  }[];
}

export interface SecuritySession {
  id: string;
  userId: string;
  userRole: UserRole;
  userName: string;
  phoneOrEmail: string;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
  expiresAt: string;
  tokenHash: string;
  status: 'active' | 'revoked' | 'expired';
}

export interface LandlordProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  address: string;
  currency: CurrencyCode;
  bankDetails: BankDetails;
  status?: 'active' | 'suspended' | 'pending_verification';
  kycStatus?: 'verified' | 'pending' | 'flagged';
  propertyCount?: number;
  unitCount?: number;
  totalCollected?: number;
  rating?: number;
  joinedDate?: string;
  deviceInfo?: {
    os: 'iOS' | 'Android' | 'Web';
    appVersion: string;
    lastActive: string;
  };
}

export interface TenantProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  unitNumber: string;
  propertyName: string;
  propertyAddress: string;
  landlordId?: string;
  rentAmount: number;
  depositAmount: number;
  leaseStart: string;
  leaseEnd: string;
  dueDay: number; // e.g. 1st or 5th of month
  status: 'active' | 'notice' | 'inactive' | 'suspended';
  kycStatus?: 'verified' | 'pending' | 'flagged';
  emergencyContact?: string;
  notes?: string;
  avatarUrl?: string;
  paymentHealthScore?: number; // 0-100 score
  autoPayEnabled?: boolean;
  deviceInfo?: {
    os: 'iOS' | 'Android' | 'Web';
    appVersion: string;
    lastActive: string;
  };
}

export interface PropertyManagerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  assignedProperties: string[];
  role: 'property_manager' | 'auditor';
  status: 'active' | 'suspended';
  permissionsCount: number;
  lastActive: string;
}

export interface RentCycleRecord {
  id: string;
  tenantId: string;
  month: string; // "YYYY-MM" format e.g. "2026-08"
  monthName: string; // e.g. "August 2026"
  totalDue: number;
  amountPaid: number;
  balanceDue: number;
  dueDate: string; // "YYYY-MM-DD"
  status: 'paid' | 'partial' | 'pending' | 'overdue';
  lastPaymentDate?: string;
  payments: PaymentRecord[];
}

export interface PaymentRecord {
  id: string;
  receiptNumber: string;
  tenantId: string;
  tenantName?: string;
  landlordId?: string;
  landlordName?: string;
  propertyName?: string;
  unitNumber?: string;
  cycleId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: 'upi' | 'bank_transfer' | 'cash' | 'card' | 'cheque';
  transactionRef: string;
  paidBy: string;
  notes?: string;
  status: 'completed' | 'pending' | 'failed' | 'disputed' | 'refunded';
  gatewayFee?: number;
  payoutStatus?: 'settled' | 'pending_settlement' | 'held';
  disputeReason?: string;
}

export interface RentIncreaseSchedule {
  id: string;
  tenantId: string;
  currentRent: number;
  newRent: number;
  increaseType: 'fixed' | 'percentage';
  increaseValue: number;
  scheduledDate: string; // Creation date
  effectiveDate: string; // "YYYY-MM-DD" when it activates
  noticeDueDate: string; // 30 days prior to effective date
  reason?: string;
  status: 'scheduled' | 'notice_sent' | 'applied' | 'cancelled';
  noticeSentDate?: string;
  appliedDate?: string;
}

export interface AppNotification {
  id: string;
  recipientId: string; // 'all_landlords' | 'landlord_1' | tenantId | 'super_admin'
  recipientRole: UserRole | 'all';
  title: string;
  message: string;
  date: string;
  type: 'due_reminder' | 'payment_received' | 'rent_increase_notice' | 'overdue_alert' | 'system' | 'broadcast' | 'security';
  isRead: boolean;
  channel?: 'in_app' | 'push' | 'sms' | 'email';
  metadata?: {
    tenantId?: string;
    amount?: number;
    receiptId?: string;
    effectiveDate?: string;
    broadcastScope?: string;
  };
}

export interface NotificationTemplate {
  id: string;
  name: string;
  category: 'payment_reminder' | 'rent_increase' | 'payment_receipt' | 'lease_renewal' | 'maintenance' | 'security' | 'custom';
  titleTemplate: string;
  bodyTemplate: string;
  supportedChannels: ('push' | 'sms' | 'email' | 'in_app')[];
  availableVariables: string[];
  targetAudience: 'tenants' | 'landlords' | 'all';
  isActive: boolean;
  lastModified: string;
  modifiedBy: string;
}

export interface RolePermissionConfig {
  id: string;
  roleKey: string;
  name: string;
  description: string;
  badgeColor: string;
  isSystemDefault: boolean;
  userCount: number;
  permissions: {
    // User module
    viewUsers: boolean;
    createUser: boolean;
    editUser: boolean;
    suspendUser: boolean;
    deleteUser: boolean;
    impersonateUser: boolean;
    verifyKYC: boolean;
    // Finance & Payment module
    viewAllPayments: boolean;
    reconcilePayment: boolean;
    issueRefunds: boolean;
    overrideRentSchedule: boolean;
    manageBankDetails: boolean;
    // Notifications & Communications
    manageNotificationTemplates: boolean;
    broadcastSystemAlerts: boolean;
    sendDirectAlert: boolean;
    // System & Data
    exportCSVData: boolean;
    exportAuditReports: boolean;
    viewAuditLogs: boolean;
    manageRolesAndPermissions: boolean;
    accessSystemAnalytics: boolean;
    configurePlatformSettings: boolean;
  };
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  action: string;
  category: 'USER_MANAGEMENT' | 'PAYMENT_OP' | 'RENT_ADJUSTMENT' | 'TEMPLATE_EDIT' | 'RBAC_CHANGE' | 'DATA_EXPORT' | 'SECURITY_AUTH' | 'SYSTEM_SETTING';
  severity: 'info' | 'warning' | 'critical';
  details: string;
  ipAddress: string;
  targetResource?: string;
  diffPayload?: {
    before?: any;
    after?: any;
  };
}

export interface PlatformMetricSummary {
  totalPlatformGMV: number;
  monthlyRevenue: number;
  collectionSuccessRate: number; // e.g. 96.8%
  activeTenantsCount: number;
  activeLandlordsCount: number;
  totalPropertiesCount: number;
  totalUnitsCount: number;
  totalOverdueAmount: number;
  overdueCasesCount: number;
  platformUptimePercent: number;
  avgPaymentSettlementHours: number;
  pushNotificationDeliveryRate: number;
}
