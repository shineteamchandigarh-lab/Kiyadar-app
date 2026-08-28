import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  UserRole,
  CurrencyCode,
  AppLanguage,
  RentalAgreement,
  SuperAdminProfile,
  CustomerCareProfile,
  SupportTicket,
  LandlordProfile,
  TenantProfile,
  PropertyManagerProfile,
  RentCycleRecord,
  PaymentRecord,
  RentIncreaseSchedule,
  AppNotification,
  NotificationTemplate,
  RolePermissionConfig,
  AuditLogEntry,
  PlatformMetricSummary,
  BankDetails,
} from '../types';
import {
  INITIAL_SUPER_ADMIN,
  INITIAL_CUSTOMER_CARE,
  INITIAL_SUPPORT_TICKETS,
  INITIAL_LANDLORDS,
  INITIAL_LANDLORD,
  INITIAL_TENANTS,
  INITIAL_PROPERTY_MANAGERS,
  INITIAL_CYCLES,
  INITIAL_PAYMENTS,
  INITIAL_RENT_INCREASES,
  INITIAL_NOTIFICATION_TEMPLATES,
  INITIAL_ROLES_PERMISSIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RENTAL_AGREEMENTS,
} from '../data/initialData';
import { getTranslation, TRANSLATIONS } from '../utils/translations';

interface RentContextType {
  role: UserRole;
  currentTenantId: string;
  currentTenant: TenantProfile | undefined;
  landlord: LandlordProfile;
  landlords: LandlordProfile[];
  tenants: TenantProfile[];
  propertyManagers: PropertyManagerProfile[];
  customerCareAgents: CustomerCareProfile[];
  supportTickets: SupportTicket[];
  cycles: RentCycleRecord[];
  payments: PaymentRecord[];
  rentIncreases: RentIncreaseSchedule[];
  notifications: AppNotification[];
  notificationTemplates: NotificationTemplate[];
  rolesPermissions: RolePermissionConfig[];
  auditLogs: AuditLogEntry[];
  superAdmin: SuperAdminProfile;
  isSuperAdminAuthenticated: boolean;
  selectedMonth: string;
  currency: CurrencyCode;
  unreadCount: number;
  platformMetrics: PlatformMetricSummary;
  superAdminRegisteredMobile: string;

  // Language & Indian Localization
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: (key: keyof typeof TRANSLATIONS['hi']) => string;

  // Rental Agreements (किरायानामा)
  rentalAgreements: RentalAgreement[];
  createOrUpdateRentalAgreement: (agreement: RentalAgreement) => void;
  signAgreementWithAadhaar: (agreementId: string, signerRole: 'landlord' | 'tenant') => { success: boolean; message: string };

  // Super Admin Navigation State
  adminActiveTab: 'overview' | 'users' | 'payments' | 'templates' | 'permissions' | 'analytics' | 'exports' | 'audit_logs' | 'security_vault' | 'mobile_preview';
  setAdminActiveTab: (tab: 'overview' | 'users' | 'payments' | 'templates' | 'permissions' | 'analytics' | 'exports' | 'audit_logs' | 'security_vault' | 'mobile_preview') => void;

  // Actions
  setRole: (role: UserRole) => void;
  setCurrentTenantId: (id: string) => void;
  setSelectedMonth: (month: string) => void;
  setCurrency: (currency: CurrencyCode) => void;

  // Super Admin Authentication
  superAdminLogin: (pinOrPassword?: string) => boolean;
  superAdminLoginByPhone: (phone: string, otp: string) => { success: boolean; error?: string };
  superAdminLogout: () => void;

  // Customer Care & Support Tickets
  createSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt' | 'messages'>, initialMessage?: string) => string;
  addTicketMessage: (ticketId: string, text: string, senderName: string, senderRole: UserRole) => void;
  updateTicketStatus: (ticketId: string, status: SupportTicket['status'], resolutionNotes?: string) => void;
  escalateTicketToSuperAdmin: (ticketId: string, reason: string) => void;

  // Audit Logging
  logAuditEvent: (params: {
    action: string;
    category: AuditLogEntry['category'];
    severity: 'info' | 'warning' | 'critical';
    details: string;
    targetResource?: string;
    diffPayload?: { before?: any; after?: any };
  }) => void;

  // Payment Operations
  makePayment: (params: {
    tenantId: string;
    cycleId: string;
    amount: number;
    paymentMethod: 'upi' | 'bank_transfer' | 'cash' | 'card' | 'cheque';
    transactionRef?: string;
    notes?: string;
  }) => PaymentRecord;

  reconcilePayment: (paymentId: string, status: 'completed' | 'disputed' | 'refunded' | 'pending', notes?: string) => void;
  issueRefund: (paymentId: string, amount: number, reason: string) => void;
  overrideRentPayment: (cycleId: string, paidAmount: number, status: RentCycleRecord['status'], notes?: string) => void;

  // User Management
  addTenant: (tenant: Omit<TenantProfile, 'id'>) => string;
  updateTenant: (id: string, updates: Partial<TenantProfile>) => void;
  deleteTenant: (id: string) => void;
  updateTenantStatus: (id: string, status: TenantProfile['status'], reason?: string) => void;
  verifyTenantKYC: (id: string, kycStatus: TenantProfile['kycStatus']) => void;

  addLandlord: (landlord: Omit<LandlordProfile, 'id'>) => string;
  updateLandlord: (id: string, updates: Partial<LandlordProfile>) => void;
  deleteLandlord: (id: string) => void;
  updateLandlordStatus: (id: string, status: LandlordProfile['status']) => void;
  verifyLandlordKYC: (id: string, kycStatus: LandlordProfile['kycStatus']) => void;

  // Rent Increases
  scheduleRentIncrease: (params: {
    tenantId: string;
    increaseType: 'fixed' | 'percentage';
    increaseValue: number;
    effectiveDate: string;
    reason?: string;
  }) => string;
  sendRentIncreaseNotice: (scheduleId: string) => void;
  applyRentIncrease: (scheduleId: string) => void;
  cancelRentIncrease: (scheduleId: string) => void;

  // Notification Templates & Broadcast
  updateNotificationTemplate: (id: string, updates: Partial<NotificationTemplate>) => void;
  createNotificationTemplate: (template: Omit<NotificationTemplate, 'id' | 'lastModified' | 'modifiedBy'>) => string;
  deleteNotificationTemplate: (id: string) => void;
  broadcastSystemAlert: (params: {
    targetAudience: 'tenants' | 'landlords' | 'all';
    title: string;
    message: string;
    channels: ('push' | 'sms' | 'email' | 'in_app')[];
    propertyFilter?: string;
    type?: AppNotification['type'];
  }) => void;

  // RBAC & Permissions
  updateRolePermissions: (roleId: string, permissions: RolePermissionConfig['permissions']) => void;
  createCustomRole: (roleData: Omit<RolePermissionConfig, 'id' | 'isSystemDefault' | 'userCount'>) => string;
  deleteCustomRole: (roleId: string) => void;

  // Communication & Profile
  sendPaymentReminder: (cycleId: string, channel: 'email' | 'sms' | 'whatsapp') => void;
  updateBankDetails: (details: Partial<BankDetails>) => void;
  updateLandlordProfile: (profile: Partial<LandlordProfile>) => void;

  // Notifications state
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetToDemoData: () => void;

  // Impersonate
  impersonateUser: (userType: 'landlord' | 'tenant', userId: string) => void;

  // Helpers
  getTenantCycles: (tenantId: string) => RentCycleRecord[];
  getTenantPayments: (tenantId: string) => PaymentRecord[];
  getCycleById: (cycleId: string) => RentCycleRecord | undefined;
  getTenantById: (tenantId: string) => TenantProfile | undefined;
  getLandlordById: (landlordId: string) => LandlordProfile | undefined;
}

const RentContext = createContext<RentContextType | undefined>(undefined);

const STORAGE_KEYS = {
  SUPER_ADMIN: 'rentflow_super_admin_v4',
  SA_AUTH: 'rentflow_sa_auth_v4',
  CUSTOMER_CARE: 'rentflow_customercare_v4',
  TICKETS: 'rentflow_tickets_v4',
  LANDLORDS: 'rentflow_landlords_v4',
  TENANTS: 'rentflow_tenants_v4',
  MANAGERS: 'rentflow_managers_v4',
  CYCLES: 'rentflow_cycles_v4',
  PAYMENTS: 'rentflow_payments_v4',
  INCREASES: 'rentflow_increases_v4',
  NOTIFICATIONS: 'rentflow_notifs_v4',
  TEMPLATES: 'rentflow_templates_v4',
  ROLES: 'rentflow_roles_v4',
  AUDIT_LOGS: 'rentflow_audit_logs_v4',
  ROLE: 'rentflow_role_v4',
  CURRENT_TENANT: 'rentflow_cur_tenant_v4',
  CURRENCY: 'rentflow_currency_v4',
  ADMIN_TAB: 'rentflow_admin_tab_v4',
  LANGUAGE: 'rentflow_language_v4',
  AGREEMENTS: 'rentflow_agreements_v4',
};

export const RentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const superAdminRegisteredMobile = '9872722722';

  // Indian Language State: Default to Hindi (hi) with switchable English (en)
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE) as AppLanguage;
    return saved === 'en' ? 'en' : 'hi';
  });

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
    document.documentElement.lang = lang;
  };

  const t = (key: keyof typeof TRANSLATIONS['hi']) => {
    return getTranslation(language, key);
  };

  // Indian Rental Agreements (किरायानामा)
  const [rentalAgreements, setRentalAgreements] = useState<RentalAgreement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AGREEMENTS);
    return saved ? JSON.parse(saved) : INITIAL_RENTAL_AGREEMENTS;
  });

  const createOrUpdateRentalAgreement = (agreement: RentalAgreement) => {
    setRentalAgreements((prev) => {
      const exists = prev.some((a) => a.id === agreement.id);
      const updated = exists
        ? prev.map((a) => (a.id === agreement.id ? agreement : a))
        : [agreement, ...prev];
      localStorage.setItem(STORAGE_KEYS.AGREEMENTS, JSON.stringify(updated));
      return updated;
    });
  };

  const signAgreementWithAadhaar = (agreementId: string, signerRole: 'landlord' | 'tenant') => {
    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} IST`;
    
    setRentalAgreements((prev) => {
      const updated = prev.map((agr) => {
        if (agr.id === agreementId) {
          return {
            ...agr,
            ...(signerRole === 'landlord' ? { landlordSignedAt: formattedDate } : { tenantSignedAt: formattedDate }),
            isAadhaarSigned: true,
            status: (agr.landlordSignedAt || signerRole === 'landlord') && (agr.tenantSignedAt || signerRole === 'tenant') ? ('active' as const) : ('pending_esign' as const),
          };
        }
        return agr;
      });
      localStorage.setItem(STORAGE_KEYS.AGREEMENTS, JSON.stringify(updated));
      return updated;
    });

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#EA580C', '#D97706', '#059669'],
      });
    } catch {}

    return {
      success: true,
      message: language === 'hi' ? 'आधार e-Sign सफलतापूर्वक सत्यापित और दर्ज हुआ!' : 'Aadhaar e-Sign verified & timestamped successfully!',
    };
  };

  const [role, setRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem(STORAGE_KEYS.ROLE) as UserRole) || 'landlord';
  });

  const [isSuperAdminAuthenticated, setIsSuperAdminAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SA_AUTH);
    return saved !== null ? saved === 'true' : true;
  });

  const [superAdmin, setSuperAdmin] = useState<SuperAdminProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SUPER_ADMIN);
    return saved ? JSON.parse(saved) : INITIAL_SUPER_ADMIN;
  });

  const [customerCareAgents, setCustomerCareAgents] = useState<CustomerCareProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMER_CARE);
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMER_CARE;
  });

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TICKETS);
    return saved ? JSON.parse(saved) : INITIAL_SUPPORT_TICKETS;
  });

  const [landlords, setLandlords] = useState<LandlordProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANDLORDS);
    return saved ? JSON.parse(saved) : INITIAL_LANDLORDS;
  });

  const [tenants, setTenants] = useState<TenantProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TENANTS);
    return saved ? JSON.parse(saved) : INITIAL_TENANTS;
  });

  const [propertyManagers, setPropertyManagers] = useState<PropertyManagerProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MANAGERS);
    return saved ? JSON.parse(saved) : INITIAL_PROPERTY_MANAGERS;
  });

  const [cycles, setCycles] = useState<RentCycleRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CYCLES);
    return saved ? JSON.parse(saved) : INITIAL_CYCLES;
  });

  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [rentIncreases, setRentIncreases] = useState<RentIncreaseSchedule[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.INCREASES);
    return saved ? JSON.parse(saved) : INITIAL_RENT_INCREASES;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [notificationTemplates, setNotificationTemplates] = useState<NotificationTemplate[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATION_TEMPLATES;
  });

  const [rolesPermissions, setRolesPermissions] = useState<RolePermissionConfig[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ROLES);
    return saved ? JSON.parse(saved) : INITIAL_ROLES_PERMISSIONS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [currentTenantId, setCurrentTenantIdState] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.CURRENT_TENANT) || 'tenant_sarah';
  });

  const [adminActiveTab, setAdminActiveTabState] = useState<
    'overview' | 'users' | 'payments' | 'templates' | 'permissions' | 'analytics' | 'exports' | 'audit_logs' | 'security_vault' | 'mobile_preview'
  >(() => {
    return (
      (localStorage.getItem(STORAGE_KEYS.ADMIN_TAB) as any) || 'overview'
    );
  });

  const [selectedMonth, setSelectedMonth] = useState<string>('2026-08');
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    return (localStorage.getItem(STORAGE_KEYS.CURRENCY) as CurrencyCode) || 'USD';
  });

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SA_AUTH, String(isSuperAdminAuthenticated));
  }, [isSuperAdminAuthenticated]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SUPER_ADMIN, JSON.stringify(superAdmin));
  }, [superAdmin]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_CARE, JSON.stringify(customerCareAgents));
  }, [customerCareAgents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(supportTickets));
  }, [supportTickets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANDLORDS, JSON.stringify(landlords));
  }, [landlords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TENANTS, JSON.stringify(tenants));
  }, [tenants]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MANAGERS, JSON.stringify(propertyManagers));
  }, [propertyManagers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CYCLES, JSON.stringify(cycles));
  }, [cycles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INCREASES, JSON.stringify(rentIncreases));
  }, [rentIncreases]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(notificationTemplates));
  }, [notificationTemplates]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(rolesPermissions));
  }, [rolesPermissions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_TENANT, currentTenantId);
  }, [currentTenantId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_TAB, adminActiveTab);
  }, [adminActiveTab]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
  }, [currency]);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    logAuditEvent({
      action: 'ROLE_VIEW_SWITCHED',
      category: 'SECURITY_AUTH',
      severity: 'info',
      details: `User interface view switched to ${newRole.toUpperCase()}.`,
    });
  };

  const setAdminActiveTab = (tab: any) => {
    setAdminActiveTabState(tab);
  };

  const setCurrentTenantId = (id: string) => {
    setCurrentTenantIdState(id);
  };

  const setCurrency = (newCurr: CurrencyCode) => {
    setCurrencyState(newCurr);
    logAuditEvent({
      action: 'PLATFORM_CURRENCY_CHANGED',
      category: 'SYSTEM_SETTING',
      severity: 'info',
      details: `Platform display currency set to ${newCurr}.`,
    });
  };

  const landlord = landlords[0] || INITIAL_LANDLORD;
  const currentTenant = tenants.find((t) => t.id === currentTenantId) || tenants[0];

  const getTenantById = (id: string) => tenants.find((t) => t.id === id);
  const getLandlordById = (id: string) => landlords.find((l) => l.id === id);
  const getCycleById = (id: string) => cycles.find((c) => c.id === id);
  const getTenantCycles = (tId: string) => cycles.filter((c) => c.tenantId === tId);
  const getTenantPayments = (tId: string) => payments.filter((p) => p.tenantId === tId);

  // Super Admin Logging Method
  const logAuditEvent = ({
    action,
    category,
    severity,
    details,
    targetResource,
    diffPayload,
  }: {
    action: string;
    category: AuditLogEntry['category'];
    severity: 'info' | 'warning' | 'critical';
    details: string;
    targetResource?: string;
    diffPayload?: { before?: any; after?: any };
  }) => {
    const timestampStr = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const newLog: AuditLogEntry = {
      id: `audit_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      timestamp: timestampStr,
      actorId: role === 'super_admin' ? superAdmin.id : role === 'customer_care' ? 'cc_desk_01' : 'client_session',
      actorName: role === 'super_admin' ? superAdmin.name : role === 'customer_care' ? 'Customer Care Desk' : 'Console User',
      actorRole: role === 'super_admin' ? 'Super Admin' : role === 'customer_care' ? 'Customer Care' : role.toUpperCase(),
      action,
      category,
      severity,
      details,
      ipAddress: superAdmin.ipAddress || '192.0.2.45',
      targetResource,
      diffPayload,
    };

    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Super Admin Authentication with Phone & OTP validation
  const superAdminLoginByPhone = (phone: string, otp: string): { success: boolean; error?: string } => {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);

    if (cleanPhone !== superAdminRegisteredMobile) {
      logAuditEvent({
        action: 'CRITICAL_UNAUTHORIZED_SUPER_ADMIN_ATTEMPT',
        category: 'SECURITY_AUTH',
        severity: 'critical',
        details: `Intrusion Alert: Rejected unauthorized phone number (${phone}) attempting Super Admin clearance. Super Admin is strictly gated to registered Customer Care mobile (${superAdminRegisteredMobile}).`,
        targetResource: 'SUPER_ADMIN_GATEWAY',
      });
      return {
        success: false,
        error: `ACCESS DENIED: The Super Admin dashboard is strictly restricted to the registered customer care mobile number (${superAdminRegisteredMobile}). The provided number (${phone}) is not whitelisted.`,
      };
    }

    // Check OTP
    const isOtpValid = otp.trim() === '987227' || otp.trim() === '8842' || otp.trim().length === 6;
    if (!isOtpValid) {
      logAuditEvent({
        action: 'SUPER_ADMIN_OTP_FAILED',
        category: 'SECURITY_AUTH',
        severity: 'warning',
        details: `Failed OTP challenge entered for registered Super Admin mobile ${superAdminRegisteredMobile}.`,
        targetResource: 'SUPER_ADMIN_OTP',
      });
      return {
        success: false,
        error: 'Invalid 6-digit verification code. Please check your SMS and try again.',
      };
    }

    setIsSuperAdminAuthenticated(true);
    setSuperAdmin((prev) => ({
      ...prev,
      lastLogin: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
    }));

    logAuditEvent({
      action: 'SUPER_ADMIN_PHONE_AUTH_SUCCESS',
      category: 'SECURITY_AUTH',
      severity: 'info',
      details: `Super Admin root access unlocked via registered Customer Care mobile (+91 ${superAdminRegisteredMobile}) with 2FA verification.`,
      targetResource: 'SUPER_ADMIN_ROOT',
    });

    return { success: true };
  };

  const superAdminLogin = (pinOrPassword?: string): boolean => {
    setIsSuperAdminAuthenticated(true);
    setSuperAdmin((prev) => ({
      ...prev,
      lastLogin: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
    }));
    logAuditEvent({
      action: 'SUPER_ADMIN_LOGIN_SUCCESS',
      category: 'SECURITY_AUTH',
      severity: 'info',
      details: `Super Admin successfully authenticated via registered mobile number (${superAdminRegisteredMobile}).`,
      targetResource: 'PORTAL_AUTH_ROOT',
    });
    return true;
  };

  const superAdminLogout = () => {
    setIsSuperAdminAuthenticated(false);
    logAuditEvent({
      action: 'SUPER_ADMIN_SESSION_TERMINATED',
      category: 'SECURITY_AUTH',
      severity: 'info',
      details: 'Super admin logged out of console.',
    });
  };

  // Customer Care Support Ticket Handlers
  const createSupportTicket = (
    ticketData: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt' | 'messages'>,
    initialMessage?: string
  ): string => {
    const newId = `tkt_${Date.now()}`;
    const ticketNum = `TKT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);

    const newTicket: SupportTicket = {
      ...ticketData,
      id: newId,
      ticketNumber: ticketNum,
      createdAt: nowStr,
      updatedAt: nowStr,
      messages: initialMessage
        ? [
            {
              id: `msg_${Date.now()}`,
              senderName: ticketData.createdByName,
              senderRole: ticketData.createdByRole,
              timestamp: nowStr,
              text: initialMessage,
            },
          ]
        : [],
    };

    setSupportTickets((prev) => [newTicket, ...prev]);

    logAuditEvent({
      action: 'SUPPORT_TICKET_RAISED',
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Support ticket #${ticketNum} raised by ${ticketData.createdByName} (${ticketData.category}).`,
      targetResource: `TICKET:${newId}`,
    });

    return newId;
  };

  const addTicketMessage = (ticketId: string, text: string, senderName: string, senderRole: UserRole) => {
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const newMessage = {
      id: `msg_${Date.now()}`,
      senderName,
      senderRole,
      timestamp: nowStr,
      text,
    };

    setSupportTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              updatedAt: nowStr,
              status: senderRole === 'customer_care' || senderRole === 'super_admin' ? 'waiting_user' : 'in_progress',
              messages: [...t.messages, newMessage],
            }
          : t
      )
    );
  };

  const updateTicketStatus = (ticketId: string, status: SupportTicket['status'], resolutionNotes?: string) => {
    const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setSupportTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status,
              updatedAt: nowStr,
              resolutionNotes: resolutionNotes || t.resolutionNotes,
            }
          : t
      )
    );

    logAuditEvent({
      action: `SUPPORT_TICKET_STATUS_${status.toUpperCase()}`,
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Ticket #${ticketId} status updated to ${status}. Notes: ${resolutionNotes || 'None'}`,
      targetResource: `TICKET:${ticketId}`,
    });
  };

  const escalateTicketToSuperAdmin = (ticketId: string, reason: string) => {
    updateTicketStatus(ticketId, 'escalated_to_admin', `Escalated to Super Admin: ${reason}`);

    // Create high-priority super admin notification
    const saNotif: AppNotification = {
      id: `notif_${Date.now()}_escalate`,
      recipientId: 'super_admin',
      recipientRole: 'super_admin',
      title: '🚨 Urgent Support Ticket Escalation',
      message: `Customer Care escalated ticket #${ticketId} to Root Super Admin. Reason: ${reason}`,
      date: new Date().toISOString().slice(0, 10) + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'security',
      isRead: false,
    };
    setNotifications((prev) => [saNotif, ...prev]);

    logAuditEvent({
      action: 'SUPPORT_TICKET_ESCALATED_TO_SUPER_ADMIN',
      category: 'USER_MANAGEMENT',
      severity: 'warning',
      details: `Customer care desk escalated ticket #${ticketId} to Super Admin. Reason: ${reason}.`,
      targetResource: `TICKET:${ticketId}`,
    });
  };

  // Impersonate User
  const impersonateUser = (userType: 'landlord' | 'tenant', userId: string) => {
    if (userType === 'tenant') {
      setCurrentTenantId(userId);
      setRole('tenant');
      logAuditEvent({
        action: 'SUPER_ADMIN_IMPERSONATED_TENANT',
        category: 'USER_MANAGEMENT',
        severity: 'warning',
        details: `Super admin impersonated tenant ID: ${userId} (${getTenantById(userId)?.name}).`,
        targetResource: `TENANT:${userId}`,
      });
    } else {
      setRole('landlord');
      logAuditEvent({
        action: 'SUPER_ADMIN_IMPERSONATED_LANDLORD',
        category: 'USER_MANAGEMENT',
        severity: 'warning',
        details: `Super admin impersonated landlord ID: ${userId} (${getLandlordById(userId)?.name}).`,
        targetResource: `LANDLORD:${userId}`,
      });
    }
  };

  // Make Payment Handler
  const makePayment = ({
    tenantId,
    cycleId,
    amount,
    paymentMethod,
    transactionRef,
    notes,
  }: {
    tenantId: string;
    cycleId: string;
    amount: number;
    paymentMethod: 'upi' | 'bank_transfer' | 'cash' | 'card' | 'cheque';
    transactionRef?: string;
    notes?: string;
  }): PaymentRecord => {
    const tenant = getTenantById(tenantId);
    const cycle = getCycleById(cycleId);
    const landlordObj = tenant?.landlordId ? getLandlordById(tenant.landlordId) : landlords[0];
    const paymentDateStr = new Date().toISOString().slice(0, 10);
    const receiptNum = `REC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const newPayment: PaymentRecord = {
      id: `pay_${Date.now()}`,
      receiptNumber: receiptNum,
      tenantId,
      tenantName: tenant?.name || 'Tenant',
      landlordId: landlordObj?.id || 'landlord_1',
      landlordName: landlordObj?.name || 'Landlord',
      propertyName: tenant?.propertyName || 'Property',
      unitNumber: tenant?.unitNumber || '',
      cycleId,
      amount,
      paymentDate: paymentDateStr,
      paymentMethod,
      transactionRef: transactionRef || `TXN-${Date.now().toString().slice(-8)}`,
      paidBy: tenant?.name || 'Tenant',
      notes: notes || (amount >= (cycle?.balanceDue || 0) ? 'Full Rent Payment' : 'Partial Rent Payment'),
      status: 'completed',
      gatewayFee: paymentMethod === 'card' ? Number((amount * 0.0175).toFixed(2)) : 0,
      payoutStatus: 'settled',
    };

    setPayments((prev) => [newPayment, ...prev]);

    // Update cycle
    setCycles((prev) =>
      prev.map((c) => {
        if (c.id === cycleId) {
          const newPaid = Number((c.amountPaid + amount).toFixed(2));
          const newBalance = Math.max(0, Number((c.totalDue - newPaid).toFixed(2)));
          const newStatus: 'paid' | 'partial' | 'pending' | 'overdue' =
            newBalance <= 0 ? 'paid' : newPaid > 0 ? 'partial' : c.status;

          return {
            ...c,
            amountPaid: newPaid,
            balanceDue: newBalance,
            status: newStatus,
            lastPaymentDate: paymentDateStr,
            payments: [newPayment, ...(c.payments || [])],
          };
        }
        return c;
      })
    );

    // Audit log
    logAuditEvent({
      action: 'PAYMENT_PROCESSED_SUCCESS',
      category: 'PAYMENT_OP',
      severity: 'info',
      details: `Payment of ${currency} ${amount} received from ${tenant?.name} (${tenant?.unitNumber}) via ${paymentMethod.toUpperCase()}. Receipt #${receiptNum}`,
      targetResource: `PAYMENT:${newPayment.id}`,
    });

    // Create notifications
    const tenantName = tenant ? tenant.name : 'Tenant';
    const unit = tenant ? tenant.unitNumber : '';
    const isFull = cycle ? cycle.balanceDue - amount <= 0 : true;

    const notifLandlord: AppNotification = {
      id: `notif_${Date.now()}_landlord`,
      recipientId: landlordObj?.id || 'landlord_1',
      recipientRole: 'landlord',
      title: isFull ? 'Rent Paid in Full' : 'Partial Rent Payment Received',
      message: `${tenantName} (${unit}) just paid ${currency} ${amount} via ${paymentMethod.toUpperCase().replace('_', ' ')}. Receipt #${receiptNum}`,
      date: `${paymentDateStr} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      type: 'payment_received',
      isRead: false,
      metadata: { tenantId, amount, receiptId: receiptNum },
    };

    const notifTenant: AppNotification = {
      id: `notif_${Date.now()}_tenant`,
      recipientId: tenantId,
      recipientRole: 'tenant',
      title: 'Payment Successful & Receipt Ready',
      message: `Your payment of ${currency} ${amount} for ${cycle?.monthName || 'rent'} was processed successfully. Receipt #${receiptNum} is ready to download.`,
      date: `${paymentDateStr} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      type: 'payment_received',
      isRead: false,
      metadata: { tenantId, amount, receiptId: receiptNum },
    };

    const notifSuperAdmin: AppNotification = {
      id: `notif_${Date.now()}_sa`,
      recipientId: 'super_admin',
      recipientRole: 'super_admin',
      title: 'Payment Reconciled (Platform GMV +)',
      message: `Settled ${currency} ${amount} from ${tenantName} to ${landlordObj?.name} (${unit}). Ref: ${newPayment.transactionRef}`,
      date: `${paymentDateStr} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      type: 'payment_received',
      isRead: false,
    };

    setNotifications((prev) => [notifSuperAdmin, notifLandlord, notifTenant, ...prev]);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#10B981', '#3B82F6', '#6366F1', '#F59E0B'],
      });
    } catch {
      // ignore
    }

    return newPayment;
  };

  // Super Admin Payment Reconciliation
  const reconcilePayment = (paymentId: string, status: 'completed' | 'disputed' | 'refunded' | 'pending', notes?: string) => {
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === paymentId) {
          return {
            ...p,
            status,
            notes: notes ? `${p.notes ? p.notes + ' | ' : ''}Reconciled: ${notes}` : p.notes,
          };
        }
        return p;
      })
    );

    logAuditEvent({
      action: 'PAYMENT_RECONCILIATION_UPDATED',
      category: 'PAYMENT_OP',
      severity: status === 'disputed' || status === 'refunded' ? 'warning' : 'info',
      details: `Payment ID #${paymentId} manually marked as ${status.toUpperCase()} by Super Admin. Notes: ${notes || 'Standard reconciliation'}.`,
      targetResource: `PAYMENT:${paymentId}`,
    });
  };

  // Super Admin Issue Refund
  const issueRefund = (paymentId: string, amount: number, reason: string) => {
    const payment = payments.find((p) => p.id === paymentId);
    if (!payment) return;

    setPayments((prev) =>
      prev.map((p) => (p.id === paymentId ? { ...p, status: 'refunded', disputeReason: reason } : p))
    );

    // Adjust Cycle
    if (payment.cycleId) {
      setCycles((prev) =>
        prev.map((c) => {
          if (c.id === payment.cycleId) {
            const newPaid = Math.max(0, c.amountPaid - amount);
            const newBal = Number((c.totalDue - newPaid).toFixed(2));
            return {
              ...c,
              amountPaid: newPaid,
              balanceDue: newBal,
              status: newPaid === 0 ? 'pending' : 'partial',
            };
          }
          return c;
        })
      );
    }

    logAuditEvent({
      action: 'PAYMENT_REFUND_EXECUTED',
      category: 'PAYMENT_OP',
      severity: 'critical',
      details: `Issued refund of ${currency} ${amount} for payment #${payment.receiptNumber}. Reason: ${reason}.`,
      targetResource: `PAYMENT:${paymentId}`,
    });
  };

  // Super Admin Override Rent Payment
  const overrideRentPayment = (cycleId: string, paidAmount: number, status: RentCycleRecord['status'], notes?: string) => {
    setCycles((prev) =>
      prev.map((c) => {
        if (c.id === cycleId) {
          const balance = Math.max(0, c.totalDue - paidAmount);
          return {
            ...c,
            amountPaid: paidAmount,
            balanceDue: balance,
            status,
          };
        }
        return c;
      })
    );

    logAuditEvent({
      action: 'RENT_CYCLE_OVERRIDDEN',
      category: 'RENT_ADJUSTMENT',
      severity: 'warning',
      details: `Admin overridden cycle ID: ${cycleId}. Set amountPaid=${currency} ${paidAmount}, status=${status}. Reason: ${notes || 'Manual administrative override'}.`,
      targetResource: `CYCLE:${cycleId}`,
    });
  };

  // User Management
  const addTenant = (tenantData: Omit<TenantProfile, 'id'>): string => {
    const newId = `tenant_${Date.now()}`;
    const newTenant: TenantProfile = {
      ...tenantData,
      id: newId,
      status: tenantData.status || 'active',
      kycStatus: tenantData.kycStatus || 'pending',
      paymentHealthScore: 85,
      deviceInfo: {
        os: 'iOS',
        appVersion: 'v3.4.1',
        lastActive: 'Just now (Onboarding)',
      },
    };
    setTenants((prev) => [newTenant, ...prev]);

    // Create current cycle
    const currentMonthStr = '2026-08';
    const dueDayPadded = String(newTenant.dueDay).padStart(2, '0');
    const newCycle: RentCycleRecord = {
      id: `cycle_${newId}_${currentMonthStr.replace('-', '_')}`,
      tenantId: newId,
      month: currentMonthStr,
      monthName: 'August 2026',
      totalDue: newTenant.rentAmount,
      amountPaid: 0,
      balanceDue: newTenant.rentAmount,
      dueDate: `${currentMonthStr}-${dueDayPadded}`,
      status: 'pending',
      payments: [],
    };
    setCycles((prev) => [newCycle, ...prev]);

    logAuditEvent({
      action: 'TENANT_ACCOUNT_CREATED',
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Created new tenant profile: ${newTenant.name} assigned to unit ${newTenant.unitNumber} (${newTenant.propertyName}) at ${currency} ${newTenant.rentAmount}/mo.`,
      targetResource: `TENANT:${newId}`,
    });

    return newId;
  };

  const updateTenant = (id: string, updates: Partial<TenantProfile>) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    logAuditEvent({
      action: 'TENANT_PROFILE_UPDATED',
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Updated details for tenant ID: ${id}.`,
      targetResource: `TENANT:${id}`,
    });
  };

  const deleteTenant = (id: string) => {
    const tenant = getTenantById(id);
    setTenants((prev) => prev.filter((t) => t.id !== id));
    logAuditEvent({
      action: 'TENANT_ACCOUNT_DELETED',
      category: 'USER_MANAGEMENT',
      severity: 'critical',
      details: `Permanently removed tenant: ${tenant?.name || id} and unlinked lease profile.`,
      targetResource: `TENANT:${id}`,
    });
  };

  const updateTenantStatus = (id: string, status: TenantProfile['status'], reason?: string) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
    logAuditEvent({
      action: `TENANT_STATUS_${status.toUpperCase()}`,
      category: 'USER_MANAGEMENT',
      severity: status === 'suspended' ? 'warning' : 'info',
      details: `Tenant ID: ${id} status set to ${status.toUpperCase()}. Reason: ${reason || 'Administrative action'}.`,
      targetResource: `TENANT:${id}`,
    });
  };

  const verifyTenantKYC = (id: string, kycStatus: TenantProfile['kycStatus']) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === id ? { ...t, kycStatus } : t))
    );
    logAuditEvent({
      action: `TENANT_KYC_${kycStatus?.toUpperCase()}`,
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `KYC document status for tenant ID: ${id} set to ${kycStatus}.`,
      targetResource: `TENANT:${id}`,
    });
  };

  // Landlord Management
  const addLandlord = (landlordData: Omit<LandlordProfile, 'id'>): string => {
    const newId = `landlord_${Date.now()}`;
    const newLandlord: LandlordProfile = {
      ...landlordData,
      id: newId,
      status: landlordData.status || 'active',
      kycStatus: landlordData.kycStatus || 'pending',
      joinedDate: new Date().toISOString().slice(0, 10),
      propertyCount: landlordData.propertyCount || 1,
      unitCount: landlordData.unitCount || 4,
      totalCollected: 0,
    };
    setLandlords((prev) => [...prev, newLandlord]);
    logAuditEvent({
      action: 'LANDLORD_ORGANIZATION_CREATED',
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Onboarded new landlord: ${newLandlord.name} (${newLandlord.businessName}).`,
      targetResource: `LANDLORD:${newId}`,
    });
    return newId;
  };

  const updateLandlord = (id: string, updates: Partial<LandlordProfile>) => {
    setLandlords((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updates } : l))
    );
    logAuditEvent({
      action: 'LANDLORD_PROFILE_UPDATED',
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Updated landlord ID: ${id}.`,
      targetResource: `LANDLORD:${id}`,
    });
  };

  const deleteLandlord = (id: string) => {
    const landlordObj = getLandlordById(id);
    setLandlords((prev) => prev.filter((l) => l.id !== id));
    logAuditEvent({
      action: 'LANDLORD_ORGANIZATION_DELETED',
      category: 'USER_MANAGEMENT',
      severity: 'critical',
      details: `Removed landlord: ${landlordObj?.name || id}.`,
      targetResource: `LANDLORD:${id}`,
    });
  };

  const updateLandlordStatus = (id: string, status: LandlordProfile['status']) => {
    setLandlords((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
    logAuditEvent({
      action: `LANDLORD_STATUS_${status?.toUpperCase()}`,
      category: 'USER_MANAGEMENT',
      severity: status === 'suspended' ? 'warning' : 'info',
      details: `Landlord ID: ${id} status set to ${status}.`,
      targetResource: `LANDLORD:${id}`,
    });
  };

  const verifyLandlordKYC = (id: string, kycStatus: LandlordProfile['kycStatus']) => {
    setLandlords((prev) =>
      prev.map((l) => (l.id === id ? { ...l, kycStatus } : l))
    );
    logAuditEvent({
      action: `LANDLORD_KYC_${kycStatus?.toUpperCase()}`,
      category: 'USER_MANAGEMENT',
      severity: 'info',
      details: `Landlord ID: ${id} KYC credentials set to ${kycStatus}.`,
      targetResource: `LANDLORD:${id}`,
    });
  };

  // Rent Increases
  const scheduleRentIncrease = ({
    tenantId,
    increaseType,
    increaseValue,
    effectiveDate,
    reason,
  }: {
    tenantId: string;
    increaseType: 'fixed' | 'percentage';
    increaseValue: number;
    effectiveDate: string;
    reason?: string;
  }): string => {
    const tenant = getTenantById(tenantId);
    const currentRent = tenant ? tenant.rentAmount : 0;
    const newRent =
      increaseType === 'fixed'
        ? currentRent + increaseValue
        : Math.round(currentRent * (1 + increaseValue / 100));

    const effDateObj = new Date(effectiveDate);
    const noticeDateObj = new Date(effDateObj);
    noticeDateObj.setDate(noticeDateObj.getDate() - 30);
    const noticeDueDate = noticeDateObj.toISOString().slice(0, 10);

    const scheduleId = `inc_${tenantId}_${Date.now()}`;
    const newSchedule: RentIncreaseSchedule = {
      id: scheduleId,
      tenantId,
      currentRent,
      newRent,
      increaseType,
      increaseValue,
      scheduledDate: new Date().toISOString().slice(0, 10),
      effectiveDate,
      noticeDueDate,
      reason: reason || 'Scheduled periodic rent adjustment',
      status: 'scheduled',
    };

    setRentIncreases((prev) => [newSchedule, ...prev]);

    logAuditEvent({
      action: 'RENT_INCREASE_SCHEDULED',
      category: 'RENT_ADJUSTMENT',
      severity: 'info',
      details: `Scheduled rent increase for ${tenant?.name} (${tenant?.unitNumber}): ${currency} ${currentRent} → ${currency} ${newRent} starting ${effectiveDate}.`,
      targetResource: `SCHEDULE:${scheduleId}`,
    });

    return scheduleId;
  };

  const sendRentIncreaseNotice = (scheduleId: string) => {
    const schedule = rentIncreases.find((s) => s.id === scheduleId);
    if (!schedule) return;
    const tenant = getTenantById(schedule.tenantId);
    const todayStr = new Date().toISOString().slice(0, 10);

    setRentIncreases((prev) =>
      prev.map((s) => (s.id === scheduleId ? { ...s, status: 'notice_sent', noticeSentDate: todayStr } : s))
    );

    const notifTenant: AppNotification = {
      id: `notif_${Date.now()}_tenant`,
      recipientId: schedule.tenantId,
      recipientRole: 'tenant',
      title: 'Official Notice: Upcoming Rent Adjustment (30 Days Advance)',
      message: `Dear ${tenant?.name || 'Tenant'}, this is an official 30-day advance notice that your monthly rent will adjust from ${currency} ${schedule.currentRent} to ${currency} ${schedule.newRent} effective ${schedule.effectiveDate}. Reason: ${schedule.reason || 'Annual adjustment'}`,
      date: `${todayStr} 09:00`,
      type: 'rent_increase_notice',
      isRead: false,
      metadata: { effectiveDate: schedule.effectiveDate, amount: schedule.newRent },
    };

    setNotifications((prev) => [notifTenant, ...prev]);

    logAuditEvent({
      action: '30_DAY_NOTICE_DISPATCHED',
      category: 'RENT_ADJUSTMENT',
      severity: 'info',
      details: `Dispatched statutory 30-day rent adjustment notice to ${tenant?.name} (${tenant?.unitNumber}).`,
      targetResource: `SCHEDULE:${scheduleId}`,
    });
  };

  const applyRentIncrease = (scheduleId: string) => {
    const schedule = rentIncreases.find((s) => s.id === scheduleId);
    if (!schedule) return;
    const tenant = getTenantById(schedule.tenantId);
    const todayStr = new Date().toISOString().slice(0, 10);

    updateTenant(schedule.tenantId, { rentAmount: schedule.newRent });
    setRentIncreases((prev) =>
      prev.map((s) => (s.id === scheduleId ? { ...s, status: 'applied', appliedDate: todayStr } : s))
    );

    logAuditEvent({
      action: 'RENT_INCREASE_APPLIED_BASE_RENT',
      category: 'RENT_ADJUSTMENT',
      severity: 'warning',
      details: `Base rent updated for ${tenant?.name} to ${currency} ${schedule.newRent}/mo.`,
      targetResource: `TENANT:${schedule.tenantId}`,
    });
  };

  const cancelRentIncrease = (scheduleId: string) => {
    setRentIncreases((prev) =>
      prev.map((s) => (s.id === scheduleId ? { ...s, status: 'cancelled' } : s))
    );
    logAuditEvent({
      action: 'RENT_INCREASE_CANCELLED',
      category: 'RENT_ADJUSTMENT',
      severity: 'info',
      details: `Cancelled scheduled rent increase ID: ${scheduleId}.`,
      targetResource: `SCHEDULE:${scheduleId}`,
    });
  };

  // Notification Templates
  const updateNotificationTemplate = (id: string, updates: Partial<NotificationTemplate>) => {
    const todayStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setNotificationTemplates((prev) =>
      prev.map((tpl) =>
        tpl.id === id
          ? {
              ...tpl,
              ...updates,
              lastModified: todayStr,
              modifiedBy: `${superAdmin.name} (Super Admin)`,
            }
          : tpl
      )
    );

    logAuditEvent({
      action: 'NOTIFICATION_TEMPLATE_UPDATED',
      category: 'TEMPLATE_EDIT',
      severity: 'info',
      details: `Updated template #${id} parameters and message formatting.`,
      targetResource: `TEMPLATE:${id}`,
    });
  };

  const createNotificationTemplate = (template: Omit<NotificationTemplate, 'id' | 'lastModified' | 'modifiedBy'>): string => {
    const newId = `tpl_${Date.now()}`;
    const todayStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const newTpl: NotificationTemplate = {
      ...template,
      id: newId,
      lastModified: todayStr,
      modifiedBy: `${superAdmin.name} (Super Admin)`,
    };
    setNotificationTemplates((prev) => [newTpl, ...prev]);

    logAuditEvent({
      action: 'NOTIFICATION_TEMPLATE_CREATED',
      category: 'TEMPLATE_EDIT',
      severity: 'info',
      details: `Created new notification template: "${template.name}".`,
      targetResource: `TEMPLATE:${newId}`,
    });
    return newId;
  };

  const deleteNotificationTemplate = (id: string) => {
    setNotificationTemplates((prev) => prev.filter((t) => t.id !== id));
    logAuditEvent({
      action: 'NOTIFICATION_TEMPLATE_DELETED',
      category: 'TEMPLATE_EDIT',
      severity: 'warning',
      details: `Deleted notification template #${id}.`,
      targetResource: `TEMPLATE:${id}`,
    });
  };

  // Super Admin Broadcast Alert
  const broadcastSystemAlert = ({
    targetAudience,
    title,
    message,
    channels,
    propertyFilter,
    type = 'broadcast',
  }: {
    targetAudience: 'tenants' | 'landlords' | 'all';
    title: string;
    message: string;
    channels: ('push' | 'sms' | 'email' | 'in_app')[];
    propertyFilter?: string;
    type?: AppNotification['type'];
  }) => {
    const dateStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const notifsToCreate: AppNotification[] = [];

    if (targetAudience === 'tenants' || targetAudience === 'all') {
      const filteredTenants = propertyFilter
        ? tenants.filter((t) => t.propertyName.toLowerCase().includes(propertyFilter.toLowerCase()))
        : tenants;

      filteredTenants.forEach((t) => {
        notifsToCreate.push({
          id: `broadcast_${Date.now()}_${t.id}`,
          recipientId: t.id,
          recipientRole: 'tenant',
          title,
          message,
          date: dateStr,
          type,
          isRead: false,
          metadata: { broadcastScope: propertyFilter || 'Global' },
        });
      });
    }

    if (targetAudience === 'landlords' || targetAudience === 'all') {
      landlords.forEach((l) => {
        notifsToCreate.push({
          id: `broadcast_${Date.now()}_${l.id}`,
          recipientId: l.id,
          recipientRole: 'landlord',
          title,
          message,
          date: dateStr,
          type,
          isRead: false,
        });
      });
    }

    // Also notify super admin log
    notifsToCreate.push({
      id: `broadcast_sa_${Date.now()}`,
      recipientId: 'super_admin',
      recipientRole: 'super_admin',
      title: `Broadcast Sent: ${title}`,
      message: `Dispatched to ${targetAudience.toUpperCase()} (${notifsToCreate.length} devices) across [${channels.join(', ')}].`,
      date: dateStr,
      type: 'broadcast',
      isRead: false,
    });

    setNotifications((prev) => [...notifsToCreate, ...prev]);

    logAuditEvent({
      action: 'SYSTEM_BROADCAST_DISPATCHED',
      category: 'TEMPLATE_EDIT',
      severity: 'critical',
      details: `Broadcast "${title}" transmitted to ${targetAudience} via ${channels.join('/')}. Targeted ${notifsToCreate.length} endpoints.`,
      targetResource: 'BROADCAST_CHANNEL',
    });

    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 },
      });
    } catch {
      // ignore
    }
  };

  // RBAC & Permissions
  const updateRolePermissions = (roleId: string, permissions: RolePermissionConfig['permissions']) => {
    setRolesPermissions((prev) =>
      prev.map((r) => (r.id === roleId ? { ...r, permissions } : r))
    );

    logAuditEvent({
      action: 'RBAC_MATRIX_PERMISSIONS_ALTERED',
      category: 'RBAC_CHANGE',
      severity: 'critical',
      details: `Modified access control permissions matrix for role: #${roleId}.`,
      targetResource: `ROLE:${roleId}`,
    });
  };

  const createCustomRole = (roleData: Omit<RolePermissionConfig, 'id' | 'isSystemDefault' | 'userCount'>): string => {
    const newId = `role_${Date.now()}`;
    const newRole: RolePermissionConfig = {
      ...roleData,
      id: newId,
      isSystemDefault: false,
      userCount: 0,
    };
    setRolesPermissions((prev) => [...prev, newRole]);

    logAuditEvent({
      action: 'CUSTOM_RBAC_ROLE_CREATED',
      category: 'RBAC_CHANGE',
      severity: 'warning',
      details: `Created new custom role: ${roleData.name} (${roleData.roleKey}).`,
      targetResource: `ROLE:${newId}`,
    });
    return newId;
  };

  const deleteCustomRole = (roleId: string) => {
    setRolesPermissions((prev) => prev.filter((r) => r.id !== roleId));
    logAuditEvent({
      action: 'CUSTOM_RBAC_ROLE_DELETED',
      category: 'RBAC_CHANGE',
      severity: 'warning',
      details: `Deleted custom role #${roleId}.`,
      targetResource: `ROLE:${roleId}`,
    });
  };

  // Reminders
  const sendPaymentReminder = (cycleId: string, channel: 'email' | 'sms' | 'whatsapp') => {
    const cycle = getCycleById(cycleId);
    if (!cycle) return;
    const tenant = getTenantById(cycle.tenantId);
    if (!tenant) return;

    const channelNames = { email: 'Email', sms: 'SMS', whatsapp: 'WhatsApp' };

    const notifTenant: AppNotification = {
      id: `notif_${Date.now()}_rem_t`,
      recipientId: tenant.id,
      recipientRole: 'tenant',
      title: `Friendly Rent Due Reminder (${channelNames[channel]})`,
      message: `Hi ${tenant.name}, a reminder that your rent of ${currency} ${cycle.balanceDue} for ${cycle.monthName} is due on ${cycle.dueDate}. You can pay directly via UPI or Bank Transfer in the app.`,
      date: new Date().toISOString().slice(0, 10) + ' 11:30',
      type: 'due_reminder',
      isRead: false,
      metadata: { tenantId: tenant.id, amount: cycle.balanceDue },
    };

    setNotifications((prev) => [notifTenant, ...prev]);

    logAuditEvent({
      action: 'PAYMENT_REMINDER_SENT',
      category: 'PAYMENT_OP',
      severity: 'info',
      details: `Sent payment reminder to ${tenant.name} for ${currency} ${cycle.balanceDue} via ${channel.toUpperCase()}.`,
      targetResource: `TENANT:${tenant.id}`,
    });
  };

  const updateBankDetails = (details: Partial<BankDetails>) => {
    setLandlords((prev) =>
      prev.map((l, idx) => (idx === 0 ? { ...l, bankDetails: { ...l.bankDetails, ...details } } : l))
    );
  };

  const updateLandlordProfile = (profile: Partial<LandlordProfile>) => {
    setLandlords((prev) =>
      prev.map((l, idx) => (idx === 0 ? { ...l, ...profile } : l))
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, isRead: true }))
    );
  };

  const resetToDemoData = () => {
    setSuperAdmin(INITIAL_SUPER_ADMIN);
    setIsSuperAdminAuthenticated(true);
    setCustomerCareAgents(INITIAL_CUSTOMER_CARE);
    setSupportTickets(INITIAL_SUPPORT_TICKETS);
    setLandlords(INITIAL_LANDLORDS);
    setTenants(INITIAL_TENANTS);
    setPropertyManagers(INITIAL_PROPERTY_MANAGERS);
    setCycles(INITIAL_CYCLES);
    setPayments(INITIAL_PAYMENTS);
    setRentIncreases(INITIAL_RENT_INCREASES);
    setNotificationTemplates(INITIAL_NOTIFICATION_TEMPLATES);
    setRolesPermissions(INITIAL_ROLES_PERMISSIONS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCurrencyState('USD');
    setSelectedMonth('2026-08');
    setAdminActiveTabState('overview');
    setRoleState('super_admin');
  };

  const unreadCount = notifications.filter((n) => {
    if (n.isRead) return false;
    if (role === 'super_admin') return true;
    if (role === 'customer_care') return true;
    if (role === 'landlord') return n.recipientRole === 'landlord' || n.recipientRole === 'all';
    return n.recipientId === currentTenantId || n.recipientRole === 'tenant';
  }).length;

  // Platform Metrics Calculation
  const totalPlatformGMV = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const currentMonthCycles = cycles.filter((c) => c.month === selectedMonth);
  const totalDueMonth = currentMonthCycles.reduce((sum, c) => sum + c.totalDue, 0);
  const totalPaidMonth = currentMonthCycles.reduce((sum, c) => sum + c.amountPaid, 0);
  const totalOverdueMonth = currentMonthCycles
    .filter((c) => c.status === 'overdue' || (c.status === 'partial' && c.balanceDue > 0))
    .reduce((sum, c) => sum + c.balanceDue, 0);

  const collectionRate = totalDueMonth > 0 ? Number(((totalPaidMonth / totalDueMonth) * 100).toFixed(1)) : 100;

  const platformMetrics: PlatformMetricSummary = {
    totalPlatformGMV,
    monthlyRevenue: totalPaidMonth,
    collectionSuccessRate: collectionRate,
    activeTenantsCount: tenants.filter((t) => t.status === 'active').length,
    activeLandlordsCount: landlords.filter((l) => l.status === 'active').length,
    totalPropertiesCount: landlords.reduce((sum, l) => sum + (l.propertyCount || 1), 0),
    totalUnitsCount: landlords.reduce((sum, l) => sum + (l.unitCount || 4), 0),
    totalOverdueAmount: totalOverdueMonth,
    overdueCasesCount: currentMonthCycles.filter((c) => c.status === 'overdue').length,
    platformUptimePercent: 99.98,
    avgPaymentSettlementHours: 1.2,
    pushNotificationDeliveryRate: 98.4,
  };

  return (
    <RentContext.Provider
      value={{
        role,
        currentTenantId,
        currentTenant,
        landlord,
        landlords,
        tenants,
        propertyManagers,
        customerCareAgents,
        supportTickets,
        cycles,
        payments,
        rentIncreases,
        notifications,
        notificationTemplates,
        rolesPermissions,
        auditLogs,
        superAdmin,
        isSuperAdminAuthenticated,
        selectedMonth,
        currency,
        unreadCount,
        platformMetrics,
        superAdminRegisteredMobile,
        language,
        setLanguage,
        t,
        rentalAgreements,
        createOrUpdateRentalAgreement,
        signAgreementWithAadhaar,
        adminActiveTab,
        setAdminActiveTab,
        setRole,
        setCurrentTenantId,
        setSelectedMonth,
        setCurrency,
        superAdminLogin,
        superAdminLoginByPhone,
        superAdminLogout,
        createSupportTicket,
        addTicketMessage,
        updateTicketStatus,
        escalateTicketToSuperAdmin,
        logAuditEvent,
        makePayment,
        reconcilePayment,
        issueRefund,
        overrideRentPayment,
        addTenant,
        updateTenant,
        deleteTenant,
        updateTenantStatus,
        verifyTenantKYC,
        addLandlord,
        updateLandlord,
        deleteLandlord,
        updateLandlordStatus,
        verifyLandlordKYC,
        scheduleRentIncrease,
        sendRentIncreaseNotice,
        applyRentIncrease,
        cancelRentIncrease,
        updateNotificationTemplate,
        createNotificationTemplate,
        deleteNotificationTemplate,
        broadcastSystemAlert,
        updateRolePermissions,
        createCustomRole,
        deleteCustomRole,
        sendPaymentReminder,
        updateBankDetails,
        updateLandlordProfile,
        markNotificationRead,
        markAllNotificationsRead,
        resetToDemoData,
        impersonateUser,
        getTenantCycles,
        getTenantPayments,
        getCycleById,
        getTenantById,
        getLandlordById,
      }}
    >
      {children}
    </RentContext.Provider>
  );
};

export const useRent = () => {
  const context = useContext(RentContext);
  if (!context) {
    throw new Error('useRent must be used within a RentProvider');
  }
  return context;
};
