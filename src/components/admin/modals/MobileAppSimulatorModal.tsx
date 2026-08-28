import React, { useState } from 'react';
import {
  Smartphone,
  X,
  Building2,
  User,
  RotateCcw,
  Sparkles,
  Layers,
  CheckCircle,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { LandlordDashboard } from '../../landlord/LandlordDashboard';
import { TenantDashboard } from '../../tenant/TenantDashboard';

interface MobileAppSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: 'tenant' | 'landlord';
  initialTenantId?: string;
}

export const MobileAppSimulatorModal: React.FC<MobileAppSimulatorModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'tenant',
  initialTenantId,
}) => {
  const {
    role,
    setRole,
    currentTenantId,
    setCurrentTenantId,
    tenants,
    landlord,
    currency,
  } = useRent();

  const [deviceFrame, setDeviceFrame] = useState<'iphone' | 'android'>('iphone');
  const [simulatedRole, setSimulatedRole] = useState<'tenant' | 'landlord'>(initialRole);

  if (!isOpen) return null;

  const currentSimulatedTenant =
    tenants.find((t) => t.id === currentTenantId) || tenants[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Container with top simulator tool bar */}
      <div className="flex flex-col items-center max-h-[96vh] w-full max-w-4xl">
        
        {/* Simulator Control Bar */}
        <div className="w-full bg-slate-900 text-white rounded-2xl p-3 sm:px-6 mb-3 flex flex-wrap items-center justify-between gap-3 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-xs sm:text-sm text-white flex items-center gap-2">
                Mobile Client Live Simulator
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Real-Time Context Bound
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Simulating live mobile app behavior for both tenants & landlords.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            
            {/* Role switch in simulator */}
            <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
              <button
                type="button"
                onClick={() => setSimulatedRole('tenant')}
                className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                  simulatedRole === 'tenant'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Tenant App
              </button>
              <button
                type="button"
                onClick={() => setSimulatedRole('landlord')}
                className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                  simulatedRole === 'landlord'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Landlord App
              </button>
            </div>

            {/* Tenant Selector if in tenant mode */}
            {simulatedRole === 'tenant' && (
              <select
                value={currentTenantId}
                onChange={(e) => setCurrentTenantId(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white text-xs rounded-xl px-2.5 py-1.5 focus:outline-none"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.unitNumber})
                  </option>
                ))}
              </select>
            )}

            {/* Frame toggle */}
            <div className="hidden sm:flex bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
              <button
                type="button"
                onClick={() => setDeviceFrame('iphone')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  deviceFrame === 'iphone' ? 'bg-slate-700 text-white' : 'text-slate-400'
                }`}
              >
                iOS Frame
              </button>
              <button
                type="button"
                onClick={() => setDeviceFrame('android')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  deviceFrame === 'android' ? 'bg-slate-700 text-white' : 'text-slate-400'
                }`}
              >
                Android Frame
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              title="Close Simulator"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Authentic Smartphone Frame */}
        <div
          className={`w-full max-w-[420px] bg-slate-900 ${
            deviceFrame === 'iphone'
              ? 'rounded-[50px] border-[10px] border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]'
              : 'rounded-[36px] border-[8px] border-slate-800 shadow-2xl'
          } p-3.5 flex flex-col relative overflow-hidden h-[82vh]`}
        >
          {/* Top Notch / Dynamic Island */}
          <div className="w-full flex items-center justify-between px-6 pt-1 pb-2 z-20">
            <span className="text-[11px] font-bold text-white font-mono">9:41</span>
            
            {deviceFrame === 'iphone' ? (
              <div className="w-24 h-4 bg-black rounded-full flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-900 mr-2" />
                <div className="w-2 h-2 rounded-full bg-indigo-950" />
              </div>
            ) : (
              <div className="w-3.5 h-3.5 bg-black rounded-full" />
            )}

            <div className="flex items-center gap-1.5 text-white text-[10px]">
              <span>5G</span>
              <div className="w-4 h-2 border border-white rounded-sm p-0.5">
                <div className="w-full h-full bg-emerald-400 rounded-2xs" />
              </div>
            </div>
          </div>

          {/* Internal Mobile Screen Canvas */}
          <div className="flex-1 bg-slate-100 rounded-[32px] overflow-y-auto overflow-x-hidden p-3 relative scrollbar-thin">
            
            {/* In-Phone mini header */}
            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs">
                  R
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-xs">RentFlow Mobile</div>
                  <p className="text-[10px] text-slate-500">
                    {simulatedRole === 'tenant'
                      ? `${currentSimulatedTenant.name} (${currentSimulatedTenant.unitNumber})`
                      : landlord.businessName}
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                {simulatedRole} App
              </span>
            </div>

            {/* Render actual full-featured view */}
            {simulatedRole === 'tenant' ? (
              <TenantDashboard />
            ) : (
              <LandlordDashboard />
            )}

          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="w-32 h-1 bg-white/40 rounded-full mx-auto mt-2 mb-0.5" />
        </div>

      </div>

    </div>
  );
};
