import React, { useState } from 'react';
import {
  Users,
  Building2,
  UserCheck,
  UserX,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Shield,
  Smartphone,
  CheckCircle2,
  Clock,
  AlertCircle,
  MoreVertical,
  Key,
  Mail,
  Phone,
  Eye,
  X,
  FileCheck,
  Send,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { TenantProfile, LandlordProfile, PropertyManagerProfile } from '../../../types';

interface UserManagementTabProps {
  onOpenMobilePreview: (userType: 'tenant' | 'landlord', id: string) => void;
}

export const UserManagementTab: React.FC<UserManagementTabProps> = ({ onOpenMobilePreview }) => {
  const {
    tenants,
    landlords,
    propertyManagers,
    currency,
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
    impersonateUser,
    broadcastSystemAlert,
  } = useRent();

  const [activeSubTab, setActiveSubTab] = useState<'all' | 'tenants' | 'landlords' | 'managers'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [kycFilter, setKycFilter] = useState<'all' | 'verified' | 'pending' | 'flagged'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended' | 'notice'>('all');

  // Modals state
  const [selectedUserForDossier, setSelectedUserForDossier] = useState<{
    type: 'tenant' | 'landlord' | 'manager';
    data: any;
  } | null>(null);

  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [addUserType, setAddUserType] = useState<'tenant' | 'landlord'>('tenant');

  // Add User Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    unitNumber: 'Apt 101',
    propertyName: 'Highline Heights',
    propertyAddress: '120 West End Ave, Metro City',
    rentAmount: 1500,
    depositAmount: 1500,
    leaseStart: '2026-09-01',
    leaseEnd: '2027-08-31',
    dueDay: 1,
    businessName: '',
    upiId: '',
    bankName: '',
    accountNumber: '',
  });

  // Edit User Modal State
  const [editingUser, setEditingUser] = useState<{ type: 'tenant' | 'landlord'; data: any } | null>(null);

  // Filter combined user list
  const filteredTenants = tenants.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.unitNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.propertyName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesKyc = kycFilter === 'all' || t.kycStatus === kycFilter;
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchesSearch && matchesKyc && matchesStatus;
  });

  const filteredLandlords = landlords.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.businessName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesKyc = kycFilter === 'all' || l.kycStatus === kycFilter;
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchesSearch && matchesKyc && matchesStatus;
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (addUserType === 'tenant') {
      addTenant({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        unitNumber: formData.unitNumber,
        propertyName: formData.propertyName,
        propertyAddress: formData.propertyAddress,
        rentAmount: Number(formData.rentAmount),
        depositAmount: Number(formData.depositAmount),
        leaseStart: formData.leaseStart,
        leaseEnd: formData.leaseEnd,
        dueDay: Number(formData.dueDay),
        status: 'active',
        kycStatus: 'pending',
      });
    } else {
      addLandlord({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        businessName: formData.businessName || `${formData.name} Properties`,
        address: formData.propertyAddress,
        currency: 'USD',
        status: 'active',
        kycStatus: 'pending',
        propertyCount: 1,
        unitCount: 6,
        bankDetails: {
          upiId: formData.upiId || `${formData.name.toLowerCase().replace(/\s+/g, '')}@okaxis`,
          accountName: formData.businessName || formData.name,
          accountNumber: formData.accountNumber || '1234567890',
          bankName: formData.bankName || 'Chase Bank',
        },
      });
    }

    setIsAddUserModalOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      unitNumber: 'Apt 101',
      propertyName: 'Highline Heights',
      propertyAddress: '120 West End Ave, Metro City',
      rentAmount: 1500,
      depositAmount: 1500,
      leaseStart: '2026-09-01',
      leaseEnd: '2027-08-31',
      dueDay: 1,
      businessName: '',
      upiId: '',
      bankName: '',
      accountNumber: '',
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    if (editingUser.type === 'tenant') {
      updateTenant(editingUser.data.id, editingUser.data);
    } else {
      updateLandlord(editingUser.data.id, editingUser.data);
    }
    setEditingUser(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header with Search and Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            User Identity & Tenant/Landlord Directory
          </h2>
          <p className="text-xs text-slate-500">
            Full administrative control over tenant leases, landlord accounts, KYC verifications, and permissions.
          </p>
        </div>

        <button
          onClick={() => setIsAddUserModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-emerald-400" />
          Add User Account
        </button>
      </div>

      {/* Filter and Tab Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          {/* Sub-tab selection */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveSubTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSubTab === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Directory ({tenants.length + landlords.length})
            </button>
            <button
              onClick={() => setActiveSubTab('tenants')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSubTab === 'tenants'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tenants ({tenants.length})
            </button>
            <button
              onClick={() => setActiveSubTab('landlords')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSubTab === 'landlords'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Landlords ({landlords.length})
            </button>
            <button
              onClick={() => setActiveSubTab('managers')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSubTab === 'managers'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Managers ({propertyManagers.length})
            </button>
          </div>

          {/* KYC and Status Dropdowns */}
          <div className="flex items-center gap-2">
            <select
              value={kycFilter}
              onChange={(e) => setKycFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value="all">All KYC States</option>
              <option value="verified">KYC Verified</option>
              <option value="pending">KYC Pending</option>
              <option value="flagged">KYC Flagged</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="suspended">Suspended Only</option>
            </select>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by user name, unit number, property name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Main Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[11px]">
              <tr>
                <th className="px-5 py-3.5">User Identity</th>
                <th className="px-4 py-3.5">Role & Property Assignment</th>
                <th className="px-4 py-3.5">Rent / Financials</th>
                <th className="px-4 py-3.5">KYC Status</th>
                <th className="px-4 py-3.5">Account Status</th>
                <th className="px-4 py-3.5">App Client & Device</th>
                <th className="px-5 py-3.5 text-right">Super Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              
              {/* Render Landlords */}
              {(activeSubTab === 'all' || activeSubTab === 'landlords') &&
                filteredLandlords.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                          {l.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{l.name}</p>
                          <p className="text-[11px] text-slate-500">{l.email}</p>
                          <p className="text-[10px] text-slate-400">{l.phone}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                        <Building2 className="w-3 h-3" /> Landlord
                      </span>
                      <p className="text-[11px] text-slate-600 mt-1 font-semibold">{l.businessName}</p>
                      <p className="text-[10px] text-slate-400">{l.propertyCount} Properties · {l.unitCount} Units</p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-bold text-slate-900">
                        {currency} {(l.totalCollected || 124000).toLocaleString()}
                      </p>
                      <p className="text-[10px] text-emerald-600">UPI: {l.bankDetails.upiId}</p>
                    </td>

                    <td className="px-4 py-4">
                      <button
                        onClick={() =>
                          verifyLandlordKYC(l.id, l.kycStatus === 'verified' ? 'pending' : 'verified')
                        }
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer ${
                          l.kycStatus === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                        title="Click to toggle KYC status"
                      >
                        {l.kycStatus === 'verified' ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Clock className="w-3 h-3 text-amber-600" />
                        )}
                        {l.kycStatus === 'verified' ? 'Verified KYC' : 'Pending Review'}
                      </button>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          l.status === 'active'
                            ? 'bg-emerald-100/70 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {l.status?.toUpperCase() || 'ACTIVE'}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[11px] text-slate-500">
                      <div className="flex items-center gap-1 text-slate-700 font-semibold">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        {l.deviceInfo?.os || 'iOS'} · {l.deviceInfo?.appVersion || 'v3.4.1'}
                      </div>
                      <p className="text-[10px] text-slate-400">Active {l.deviceInfo?.lastActive || 'Today'}</p>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onOpenMobilePreview('landlord', l.id)}
                          className="p-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors"
                          title="Preview in Mobile App simulator"
                        >
                          <Smartphone className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => impersonateUser('landlord', l.id)}
                          className="p-1.5 rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                          title="Impersonate landlord session"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingUser({ type: 'landlord', data: { ...l } })}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                          title="Edit landlord profile"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            updateLandlordStatus(l.id, l.status === 'active' ? 'suspended' : 'active')
                          }
                          className={`p-1.5 rounded-lg transition-colors ${
                            l.status === 'active'
                              ? 'text-rose-600 hover:bg-rose-50'
                              : 'text-emerald-600 hover:bg-emerald-50'
                          }`}
                          title={l.status === 'active' ? 'Suspend landlord' : 'Reactivate landlord'}
                        >
                          {l.status === 'active' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {/* Render Tenants */}
              {(activeSubTab === 'all' || activeSubTab === 'tenants') &&
                filteredTenants.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                          {t.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{t.name}</p>
                          <p className="text-[11px] text-slate-500">{t.email}</p>
                          <p className="text-[10px] text-slate-400">{t.phone}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Tenant · {t.unitNumber}
                      </span>
                      <p className="text-[11px] text-slate-700 mt-1 font-semibold">{t.propertyName}</p>
                      <p className="text-[10px] text-slate-400">Lease: {t.leaseStart} to {t.leaseEnd}</p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-bold text-slate-900">
                        {currency} {t.rentAmount.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">/mo</span>
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] text-slate-500 font-semibold">Health:</span>
                        <span
                          className={`text-[10px] font-bold px-1.5 rounded ${
                            (t.paymentHealthScore || 90) >= 90
                              ? 'bg-emerald-100 text-emerald-800'
                              : (t.paymentHealthScore || 90) >= 75
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {t.paymentHealthScore || 90}/100
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <button
                        onClick={() =>
                          verifyTenantKYC(t.id, t.kycStatus === 'verified' ? 'pending' : 'verified')
                        }
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer ${
                          t.kycStatus === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                        title="Click to toggle KYC status"
                      >
                        {t.kycStatus === 'verified' ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Clock className="w-3 h-3 text-amber-600" />
                        )}
                        {t.kycStatus === 'verified' ? 'Verified KYC' : 'Pending Review'}
                      </button>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          t.status === 'active'
                            ? 'bg-emerald-100/70 text-emerald-800'
                            : t.status === 'suspended'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {t.status.toUpperCase()}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[11px] text-slate-500">
                      <div className="flex items-center gap-1 text-slate-700 font-semibold">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        {t.deviceInfo?.os || 'iOS'} · {t.deviceInfo?.appVersion || 'v3.4.1'}
                      </div>
                      <p className="text-[10px] text-slate-400">Last active {t.deviceInfo?.lastActive || 'Today'}</p>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onOpenMobilePreview('tenant', t.id)}
                          className="p-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors"
                          title="Preview in Mobile App simulator"
                        >
                          <Smartphone className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => impersonateUser('tenant', t.id)}
                          className="p-1.5 rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                          title="Impersonate tenant session"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingUser({ type: 'tenant', data: { ...t } })}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                          title="Edit tenant details"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            updateTenantStatus(t.id, t.status === 'active' ? 'suspended' : 'active')
                          }
                          className={`p-1.5 rounded-lg transition-colors ${
                            t.status === 'active'
                              ? 'text-rose-600 hover:bg-rose-50'
                              : 'text-emerald-600 hover:bg-emerald-50'
                          }`}
                          title={t.status === 'active' ? 'Suspend tenant account' : 'Reactivate tenant'}
                        >
                          {t.status === 'active' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Permanently delete ${t.name}?`)) {
                              deleteTenant(t.id);
                            }
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete tenant profile"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {/* Render Managers */}
              {(activeSubTab === 'all' || activeSubTab === 'managers') &&
                propertyManagers.map((pm) => (
                  <tr key={pm.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xs">
                          {pm.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{pm.name}</p>
                          <p className="text-[11px] text-slate-500">{pm.email}</p>
                          <p className="text-[10px] text-slate-400">{pm.phone}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                        <Shield className="w-3 h-3" /> {pm.role.replace('_', ' ').toUpperCase()}
                      </span>
                      <p className="text-[11px] text-slate-600 mt-1 font-semibold">{pm.assignedProperties.join(', ')}</p>
                    </td>

                    <td className="px-4 py-4 text-slate-500 text-xs">
                      {pm.permissionsCount} RBAC Permissions Granted
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Internal Staff
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-100/70 text-emerald-800">
                        {pm.status.toUpperCase()}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[11px] text-slate-500">
                      <span>Web & Field App</span>
                      <p className="text-[10px] text-slate-400">Active {pm.lastActive}</p>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <span className="text-xs text-slate-400">Staff Account</span>
                    </td>
                  </tr>
                ))}

            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Create User Account</h3>
                <p className="text-xs text-slate-400">Register new tenant lease or landlord property management profile.</p>
              </div>
              <button
                onClick={() => setIsAddUserModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              
              {/* Type Switcher */}
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setAddUserType('tenant')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    addUserType === 'tenant' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Tenant Account
                </button>
                <button
                  type="button"
                  onClick={() => setAddUserType('landlord')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    addUserType === 'landlord' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Landlord / Organization
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jordan Hayes"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jordan@example.com"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-1122"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                {addUserType === 'tenant' ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Unit Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.unitNumber}
                      onChange={(e) => setFormData({ ...formData, unitNumber: e.target.value })}
                      placeholder="e.g. Apt 304"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Business Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Skyline Living LLC"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                )}
              </div>

              {addUserType === 'tenant' ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Property Name</label>
                      <input
                        type="text"
                        value={formData.propertyName}
                        onChange={(e) => setFormData({ ...formData, propertyName: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Monthly Rent ({currency}) *</label>
                      <input
                        type="number"
                        required
                        value={formData.rentAmount}
                        onChange={(e) => setFormData({ ...formData, rentAmount: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">UPI ID for Rent Collections</label>
                    <input
                      type="text"
                      value={formData.upiId}
                      onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                      placeholder="business@okaxis"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={formData.bankName}
                      onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                      placeholder="Chase / Axis"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                >
                  Create {addUserType === 'tenant' ? 'Tenant' : 'Landlord'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Edit {editingUser.type === 'tenant' ? 'Tenant' : 'Landlord'}</h3>
                <p className="text-xs text-slate-400">Modify profile and lease details</p>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={editingUser.data.name}
                  onChange={(e) =>
                    setEditingUser({
                      ...editingUser,
                      data: { ...editingUser.data, name: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editingUser.data.email}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        data: { ...editingUser.data, email: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={editingUser.data.phone}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        data: { ...editingUser.data, phone: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              {editingUser.type === 'tenant' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Unit Number</label>
                    <input
                      type="text"
                      value={editingUser.data.unitNumber}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          data: { ...editingUser.data, unitNumber: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Monthly Rent ({currency})</label>
                    <input
                      type="number"
                      value={editingUser.data.rentAmount}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          data: { ...editingUser.data, rentAmount: Number(e.target.value) },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
