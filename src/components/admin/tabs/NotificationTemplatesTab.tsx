import React, { useState } from 'react';
import {
  Bell,
  Send,
  Smartphone,
  Mail,
  MessageSquare,
  Sparkles,
  Edit2,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Code,
  Tag,
  Eye,
  Sliders,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { NotificationTemplate } from '../../../types';

export const NotificationTemplatesTab: React.FC = () => {
  const {
    notificationTemplates,
    updateNotificationTemplate,
    createNotificationTemplate,
    deleteNotificationTemplate,
    broadcastSystemAlert,
    currency,
  } = useRent();

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    notificationTemplates[0]?.id || ''
  );
  const [editingTemplate, setEditingTemplate] = useState<NotificationTemplate | null>(
    notificationTemplates[0] || null
  );

  // Broadcast Alert Form State
  const [broadcastState, setBroadcastState] = useState<{
    targetAudience: 'all' | 'tenants' | 'landlords';
    title: string;
    message: string;
    propertyFilter: string;
    channels: ('push' | 'sms' | 'email' | 'in_app')[];
    type: 'broadcast' | 'maintenance' | 'due_reminder';
  }>({
    targetAudience: 'tenants',
    title: 'Water Main Line Maintenance Notice',
    message: 'Scheduled maintenance will take place this Thursday from 10 AM to 2 PM. Please ensure taps are closed.',
    propertyFilter: '',
    channels: ['push', 'in_app'],
    type: 'maintenance',
  });

  const selectedTemplate =
    notificationTemplates.find((t) => t.id === selectedTemplateId) || notificationTemplates[0];

  const handleSelectTemplate = (tpl: NotificationTemplate) => {
    setSelectedTemplateId(tpl.id);
    setEditingTemplate({ ...tpl });
  };

  const handleInsertTag = (tag: string) => {
    if (!editingTemplate) return;
    setEditingTemplate({
      ...editingTemplate,
      body: editingTemplate.body + ` {{${tag}}}`,
    });
  };

  const handleSaveTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTemplate) return;
    updateNotificationTemplate(editingTemplate.id, editingTemplate);
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    broadcastSystemAlert({
      targetAudience: broadcastState.targetAudience,
      title: broadcastState.title,
      message: broadcastState.message,
      channels: broadcastState.channels,
      propertyFilter: broadcastState.propertyFilter || undefined,
      type: broadcastState.type,
    });
  };

  // Sample interpolated preview message for phone simulation
  const sampleInterpolation = (text: string) => {
    return text
      .replace(/{{tenant_name}}/g, 'Sarah Jenkins')
      .replace(/{{landlord_name}}/g, 'Sterling Living LLC')
      .replace(/{{balance_due}}/g, `${currency} 1,500`)
      .replace(/{{due_date}}/g, 'Aug 05, 2026')
      .replace(/{{receipt_id}}/g, 'REC-2026-849201')
      .replace(/{{unit_number}}/g, 'Apt 4B')
      .replace(/{{property_name}}/g, 'Highline Heights')
      .replace(/{{effective_date}}/g, 'Sep 01, 2026')
      .replace(/{{new_rent}}/g, `${currency} 1,600`)
      .replace(/{{days_overdue}}/g, '4');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Notification Templates & System Broadcast
          </h2>
          <p className="text-xs text-slate-500">
            Configure automated push alerts, 30-day statutory hike notices, WhatsApp templates, and global emergency broadcasts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Template Selector List (1 col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-indigo-600" />
              Automated Event Triggers
            </h3>
            <span className="text-[11px] text-slate-400 font-mono font-semibold">
              {notificationTemplates.length} Active
            </span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {notificationTemplates.map((tpl) => {
              const isSelected = tpl.id === selectedTemplateId;
              return (
                <div
                  key={tpl.id}
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer text-xs ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-sm'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 text-xs truncate">
                      {tpl.name}
                    </span>
                    <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                      {tpl.eventTrigger.replace('on_', '').replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                    {tpl.body}
                  </p>
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-200/60 text-[10px] text-slate-400">
                    <span>Channels: {tpl.channels.join(', ')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Middle Column: Template Editor & Tag Inserter (1 col) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Template Editor</h3>
              <p className="text-xs text-slate-500">Fine-tune variables and delivery channels</p>
            </div>
            <button
              onClick={handleSaveTemplate}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors shadow-sm"
            >
              Save Template
            </button>
          </div>

          {editingTemplate && (
            <form onSubmit={handleSaveTemplate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  value={editingTemplate.name}
                  onChange={(e) =>
                    setEditingTemplate({ ...editingTemplate, name: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notification Title / Push Header
                </label>
                <input
                  type="text"
                  value={editingTemplate.title}
                  onChange={(e) =>
                    setEditingTemplate({ ...editingTemplate, title: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-semibold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Message Body
                  </label>
                  <span className="text-[10px] text-slate-400">Supports markdown & dynamic tags</span>
                </div>
                <textarea
                  rows={4}
                  value={editingTemplate.body}
                  onChange={(e) =>
                    setEditingTemplate({ ...editingTemplate, body: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-mono leading-relaxed"
                />
              </div>

              {/* Dynamic Variables Inserter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-indigo-600" /> Insert Dynamic Tag
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {editingTemplate.availableTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleInsertTag(tag)}
                      className="px-2 py-1 rounded bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 text-slate-700 text-[11px] font-mono border border-slate-200 transition-colors"
                    >
                      +{`{{${tag}}}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Channels */}
              <div className="pt-3 border-t border-slate-100">
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Enabled Delivery Rails
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['push', 'sms', 'email', 'in_app'].map((channel: any) => {
                    const isChecked = editingTemplate.channels.includes(channel);
                    return (
                      <label
                        key={channel}
                        className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer ${
                          isChecked
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-900 font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            const newChannels = e.target.checked
                              ? [...editingTemplate.channels, channel]
                              : editingTemplate.channels.filter((c) => c !== channel);
                            setEditingTemplate({ ...editingTemplate, channels: newChannels });
                          }}
                          className="rounded text-indigo-600 focus:ring-0"
                        />
                        <span className="capitalize">{channel.replace('_', ' ')}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-mono">
                Last modified: {editingTemplate.lastModified} by {editingTemplate.modifiedBy}
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Smartphone Lockscreen Live Simulation Preview (1 col) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-emerald-600" />
              Live Mobile Preview
            </h3>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Lock Screen Rendering
            </span>
          </div>

          {/* Smartphone Bezel */}
          <div className="w-full max-w-[280px] bg-slate-900 rounded-[36px] p-3 shadow-2xl border-4 border-slate-800 relative">
            {/* Dynamic Island / Notch */}
            <div className="w-24 h-4 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-800 mr-2" />
              <div className="w-2 h-2 rounded-full bg-indigo-950" />
            </div>

            {/* Time Display */}
            <div className="text-center text-white font-light text-2xl tracking-tight mb-4">
              9:41
              <p className="text-[10px] text-slate-400 font-normal">Tuesday, August 28</p>
            </div>

            {/* Notification Banner on Phone */}
            <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl p-3 border border-slate-700/80 shadow-lg text-white space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded bg-indigo-600 flex items-center justify-center text-[9px] font-bold">
                    R
                  </div>
                  <span className="text-[10px] font-bold text-slate-200 uppercase tracking-wider">
                    RentFlow
                  </span>
                </div>
                <span className="text-[9px] text-slate-400">now</span>
              </div>

              <p className="text-xs font-bold text-white pt-0.5">
                {editingTemplate ? sampleInterpolation(editingTemplate.title) : 'Rent Notice'}
              </p>
              <p className="text-[11px] text-slate-300 leading-snug">
                {editingTemplate ? sampleInterpolation(editingTemplate.body) : 'Payment receipt ready'}
              </p>
            </div>

            {/* Simulated Action Pills */}
            <div className="mt-3 flex gap-1.5">
              <div className="flex-1 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-[10px] font-semibold text-indigo-400">
                Pay Now
              </div>
              <div className="flex-1 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-[10px] font-semibold text-slate-300">
                View Receipt
              </div>
            </div>

            {/* Bottom Home Indicator */}
            <div className="w-24 h-1 bg-white/40 rounded-full mx-auto mt-6" />
          </div>

          <p className="text-[11px] text-slate-400 text-center mt-4">
            Simulated sample rendering with mock tenant Sarah Jenkins (Apt 4B).
          </p>
        </div>

      </div>

      {/* Instant System Broadcast Composer Section */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 rounded-2xl shadow-xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                Instant System Broadcast & Emergency Push
              </h3>
              <p className="text-xs text-slate-300">
                Transmit high-priority urgent announcements across all active tenant and landlord devices.
              </p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" /> High Delivery Priority
          </span>
        </div>

        <form onSubmit={handleSendBroadcast} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          
          <div>
            <label className="block text-slate-300 font-medium mb-1">Target Audience</label>
            <select
              value={broadcastState.targetAudience}
              onChange={(e) =>
                setBroadcastState({ ...broadcastState, targetAudience: e.target.value as any })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="tenants">All Tenants Only</option>
              <option value="landlords">All Landlords Only</option>
              <option value="all">Global (All Users & Staff)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Property Scope Filter</label>
            <input
              type="text"
              placeholder="e.g. Highline Heights (Optional)"
              value={broadcastState.propertyFilter}
              onChange={(e) =>
                setBroadcastState({ ...broadcastState, propertyFilter: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-slate-300 font-medium mb-1">Broadcast Title *</label>
            <input
              type="text"
              required
              value={broadcastState.title}
              onChange={(e) =>
                setBroadcastState({ ...broadcastState, title: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-slate-300 font-medium mb-1">Message Content *</label>
            <input
              type="text"
              required
              value={broadcastState.message}
              onChange={(e) =>
                setBroadcastState({ ...broadcastState, message: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Dispatch Broadcast Now
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
