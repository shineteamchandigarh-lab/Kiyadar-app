import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Unlock,
  Users,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  Save,
  Info,
  Check,
  X,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { RolePermissionConfig } from '../../../types';

export const RolePermissionsTab: React.FC = () => {
  const {
    rolesPermissions,
    updateRolePermissions,
    createCustomRole,
    deleteCustomRole,
  } = useRent();

  const [selectedRoleId, setSelectedRoleId] = useState<string>(rolesPermissions[0]?.id || '');
  const [isAddRoleModalOpen, setIsAddRoleModalOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleKey, setNewRoleKey] = useState('');
  const [newRoleDesc, setNewRoleDesc] = useState('');

  const selectedRole =
    rolesPermissions.find((r) => r.id === selectedRoleId) || rolesPermissions[0];

  // Permission groups configuration
  const permissionGroups = [
    {
      group: 'Identity & User Operations',
      items: [
        { key: 'viewUsers', label: 'View User Directory', desc: 'Browse tenant and landlord profiles' },
        { key: 'editUsers', label: 'Edit User Accounts', desc: 'Modify names, contact info, and leases' },
        { key: 'deleteUsers', label: 'Delete User Records', desc: 'Permanently remove tenants/landlords' },
        { key: 'banUsers', label: 'Suspend / Flag Accounts', desc: 'Lock user access for violations' },
        { key: 'impersonateUsers', label: 'Impersonate User View', desc: 'Simulate exact client mobile view' },
      ],
    },
    {
      group: 'Financials & Payment Gateways',
      items: [
        { key: 'viewPayments', label: 'View Transactions Ledger', desc: 'Browse payment history and receipts' },
        { key: 'makePayments', label: 'Initiate Client Payments', desc: 'Pay rent via UPI/ACH rails' },
        { key: 'reconcilePayments', label: 'Reconcile Settlements', desc: 'Manual payment status transitions' },
        { key: 'refundPayments', label: 'Issue Transaction Refunds', desc: 'Reverse settlements to payer' },
        { key: 'overrideRent', label: 'Override Rent Balances', desc: 'Force adjust cycle balance/status' },
      ],
    },
    {
      group: 'Lease & 30-Day Rent Hikes',
      items: [
        { key: 'manageLeases', label: 'Manage Lease Agreements', desc: 'Create and renew lease terms' },
        { key: 'scheduleRentIncreases', label: 'Schedule Rent Hikes', desc: 'Plan statutory 30-day adjustments' },
        { key: 'applyRentIncreases', label: 'Apply Base Rent Updates', desc: 'Commit increased rates to rent roll' },
      ],
    },
    {
      group: 'Broadcast & Communication',
      items: [
        { key: 'broadcastAlerts', label: 'Dispatch Broadcast Pushes', desc: 'Broadcast mass alerts across channels' },
        { key: 'editTemplates', label: 'Edit Push & SMS Templates', desc: 'Modify system template phrasing' },
      ],
    },
    {
      group: 'Root Security & Governance',
      items: [
        { key: 'manageRolesAndPermissions', label: 'Alter RBAC Matrix', desc: 'Elevate or revoke permissions' },
        { key: 'viewAuditLogs', label: 'Access Audit Vault', desc: 'Inspect immutable security logs' },
        { key: 'exportPlatformData', label: 'Export Data (CSV/JSON)', desc: 'Download compliance & tax archives' },
      ],
    },
  ];

  const handleTogglePermission = (permKey: keyof RolePermissionConfig['permissions']) => {
    if (!selectedRole) return;
    const currentVal = selectedRole.permissions[permKey];
    const newPermissions = {
      ...selectedRole.permissions,
      [permKey]: !currentVal,
    };
    updateRolePermissions(selectedRole.id, newPermissions);
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName || !newRoleKey) return;
    createCustomRole({
      name: newRoleName,
      roleKey: newRoleKey.toLowerCase().replace(/\s+/g, '_'),
      description: newRoleDesc || 'Custom organization role',
      permissions: {
        viewUsers: true,
        editUsers: false,
        deleteUsers: false,
        banUsers: false,
        impersonateUsers: false,
        viewPayments: true,
        makePayments: false,
        reconcilePayments: false,
        refundPayments: false,
        overrideRent: false,
        manageLeases: true,
        scheduleRentIncreases: false,
        applyRentIncreases: false,
        broadcastAlerts: false,
        editTemplates: false,
        manageRolesAndPermissions: false,
        viewAuditLogs: false,
        exportPlatformData: true,
      },
    });
    setIsAddRoleModalOpen(false);
    setNewRoleName('');
    setNewRoleKey('');
    setNewRoleDesc('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Role-Based Access Control (RBAC)
          </h2>
          <p className="text-xs text-slate-500">
            Granular permission matrices for Super Admins, Property Managers, Landlords, Auditors, and Custom Staff.
          </p>
        </div>

        <button
          onClick={() => setIsAddRoleModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-emerald-400" />
          Create Custom Role
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Roles List Sidebar (1 col) */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-500 px-2 mb-2">
            System & Custom Roles
          </h3>

          <div className="space-y-1.5">
            {rolesPermissions.map((r) => {
              const isSelected = r.id === selectedRoleId;
              const grantedCount = Object.values(r.permissions).filter(Boolean).length;

              return (
                <div
                  key={r.id}
                  onClick={() => setSelectedRoleId(r.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer text-xs ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/60 shadow-sm'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{r.name}</span>
                    {r.isSystemDefault && (
                      <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                        System
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {r.description}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-1.5 border-t border-slate-200/60">
                    <span>{grantedCount} / 18 Allowed</span>
                    <span>{r.userCount} Users</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Permissions Matrix Content (3 cols) */}
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          {selectedRole && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-lg">{selectedRole.name}</h3>
                    <span className="text-xs font-mono text-slate-400">({selectedRole.roleKey})</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedRole.description}</p>
                </div>

                {!selectedRole.isSystemDefault && (
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete custom role ${selectedRole.name}?`)) {
                        deleteCustomRole(selectedRole.id);
                      }
                    }}
                    className="flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-700 px-3 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Role
                  </button>
                )}
              </div>

              {/* Matrix Groups */}
              <div className="space-y-6">
                {permissionGroups.map((group) => (
                  <div key={group.group} className="space-y-2.5">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-indigo-600" />
                      {group.group}
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {group.items.map((perm) => {
                        const isGranted = (selectedRole.permissions as any)[perm.key];
                        return (
                          <div
                            key={perm.key}
                            onClick={() => handleTogglePermission(perm.key as any)}
                            className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 cursor-pointer transition-all ${
                              isGranted
                                ? 'bg-emerald-50/40 border-emerald-200 shadow-sm'
                                : 'bg-slate-50/60 border-slate-200 opacity-80 hover:opacity-100'
                            }`}
                          >
                            <div className="space-y-0.5">
                              <p className={`text-xs font-bold ${isGranted ? 'text-slate-900' : 'text-slate-600'}`}>
                                {perm.label}
                              </p>
                              <p className="text-[11px] text-slate-500">{perm.desc}</p>
                            </div>

                            <div
                              className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                                isGranted ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-400'
                              }`}
                            >
                              {isGranted ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

      </div>

      {/* Add Custom Role Modal */}
      {isAddRoleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Create Custom RBAC Role</h3>
                <p className="text-xs text-slate-400">Define scoped permission boundaries for internal staff</p>
              </div>
              <button
                onClick={() => setIsAddRoleModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRole} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Role Title *</label>
                <input
                  type="text"
                  required
                  value={newRoleName}
                  onChange={(e) => {
                    setNewRoleName(e.target.value);
                    setNewRoleKey(e.target.value.toLowerCase().replace(/\s+/g, '_'));
                  }}
                  placeholder="e.g. Regional Leasing Agent"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Role Identifier Key *</label>
                <input
                  type="text"
                  required
                  value={newRoleKey}
                  onChange={(e) => setNewRoleKey(e.target.value)}
                  placeholder="leasing_agent"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-mono focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                <input
                  type="text"
                  value={newRoleDesc}
                  onChange={(e) => setNewRoleDesc(e.target.value)}
                  placeholder="Can view rent rolls and send reminder pushes"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRoleModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                >
                  Save & Configure Permissions
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
