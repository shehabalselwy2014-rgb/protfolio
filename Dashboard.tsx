import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Store, CheckCircle2, Phone, MapPin,
  Search, Filter, Download, LogOut, ChevronDown, ChevronUp, User,
  FileSpreadsheet, TrendingUp, Calendar, RefreshCw
} from 'lucide-react';
import { getLeads, updateLeadStatus, exportToCSV, logout } from '../store';
import type { Lead } from '../types';
import { STATUS_LABELS, STATUS_COLORS } from '../types';

interface DashboardProps {
  onLogout: () => void;
}

const STATUS_OPTIONS = Object.entries(STATUS_LABELS);

export default function Dashboard({ onLogout }: DashboardProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    const data = await getLeads();
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter((l: Lead) => {
      const matchSearch = search === '' ||
        l.shop_name.includes(search) ||
        l.merchant_name.includes(search) ||
        l.employee_name.includes(search) ||
        l.phone.includes(search);
      const matchStatus = filterStatus === 'all' || l.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [leads, search, filterStatus]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter((l: Lead) => l.status === 'new').length;
    const contacted = leads.filter((l: Lead) => l.status === 'contacted').length;
    const onboarded = leads.filter((l: Lead) => l.status === 'onboarded').length;
    return { total, newLeads, contacted, onboarded };
  }, [leads]);

  const handleExport = () => {
    const csv = exportToCSV(filteredLeads);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `salam_pay_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStatusChange = async (lead: Lead, newStatus: Lead['status']) => {
    await updateLeadStatus(lead.id, newStatus);
    await loadData();
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 font-cairo pb-10">
      {/* Header */}
      <header className="bg-blue-900 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden p-1 shadow-sm">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhOGEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSI+PC9yZWN0PjxwYXRoIGQ9Ik0xNiAybTAtMiAybTAtMi0ybTAtMnoiPjwvcGF0aD48L3N2Zz4=';
                }}
              />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">سلام باي - لوحة الإدارة</h1>
              <p className="text-[10px] text-blue-200">نظام المبيعات</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              className="p-2 hover:bg-blue-800 rounded-lg transition-colors text-blue-100"
              title="تحديث البيانات"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={handleExport}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              تصدير
            </button>
            <button
              onClick={() => { logout(); onLogout(); }}
              className="flex items-center gap-2 px-4 py-2 text-blue-100 hover:bg-blue-800 rounded-lg transition-colors text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">خروج</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'إجمالي الطلبات', value: stats.total, icon: FileSpreadsheet, color: 'bg-blue-500', textColor: 'text-blue-700', bgColor: 'bg-blue-50' },
            { label: 'طلبات جديدة', value: stats.newLeads, icon: Store, color: 'bg-slate-500', textColor: 'text-slate-700', bgColor: 'bg-slate-50' },
            { label: 'تم التواصل', value: stats.contacted, icon: Phone, color: 'bg-amber-500', textColor: 'text-amber-700', bgColor: 'bg-amber-50' },
            { label: 'تم التفعيل', value: stats.onboarded, icon: CheckCircle2, color: 'bg-emerald-500', textColor: 'text-emerald-700', bgColor: 'bg-emerald-50' },
          ].map(({ label, value, icon: Icon, color, textColor, bgColor }) => (
            <motion.div
              key={label}
              whileHover={{ y: -2 }}
              className={`${bgColor} rounded-2xl p-5 border border-slate-100 shadow-sm`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-white`}>
                  <Icon className="w-5 h-5" />
                </div>
                <TrendingUp className="w-4 h-4 text-slate-400 opacity-50" />
              </div>
              <div className={`text-2xl font-bold ${textColor}`}>{value}</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                placeholder="بحث باسم المحل، التاجر، أو الموظف..."
                className="w-full border border-slate-200 rounded-xl pr-10 pl-4 py-2.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={filterStatus}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilterStatus(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-900 font-medium text-slate-700"
              >
                <option value="all">كل الحالات</option>
                {STATUS_OPTIONS.map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Leads List */}
        <div className="space-y-3">
          {loading ? (
            <div className="py-12 text-center text-slate-400 flex flex-col items-center">
              <RefreshCw className="w-8 h-8 animate-spin mb-2" />
              <p>جاري تحميل البيانات...</p>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
              <Store className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">لا توجد طلبات مطابقة</p>
            </div>
          ) : (
            filteredLeads.map((lead: Lead, idx: number) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.05, 0.5) }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-900 font-bold text-sm shrink-0">
                        {lead.shop_name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm sm:text-base">{lead.shop_name}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {lead.merchant_name || '—'}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {lead.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                      <div className="text-xs text-slate-400 sm:hidden">
                        {new Date(lead.created_at).toLocaleDateString('ar-SA')}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${STATUS_COLORS[lead.status]}`}>
                          {STATUS_LABELS[lead.status]}
                        </span>
                        <div className="w-6 h-6 flex items-center justify-center bg-slate-100 rounded-full">
                          {expandedId === lead.id ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedId === lead.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 border-t border-slate-100 pt-4 bg-slate-50/50">
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <LayoutDashboard className="w-4 h-4 text-blue-900 opacity-70" />
                              <span className="text-slate-500 w-20">الموظف:</span>
                              <span className="font-bold text-slate-700">{lead.employee_name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-blue-900 opacity-70" />
                              <span className="text-slate-500 w-20">الهاتف:</span>
                              <span className="font-bold text-slate-700 ltr">{lead.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-blue-900 opacity-70" />
                              <span className="text-slate-500 w-20">التاريخ:</span>
                              <span className="font-medium text-slate-700">{new Date(lead.created_at).toLocaleString('ar-SA')}</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            {lead.notes && (
                              <div className="bg-white rounded-xl p-3 border border-slate-200 text-xs text-slate-600 shadow-sm">
                                <span className="block font-bold text-slate-700 mb-1">الملاحظات:</span>
                                {lead.notes}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-slate-700 ml-2">تحديث حالة الطلب:</span>
                          {STATUS_OPTIONS.map(([key, label]) => (
                            <button
                              key={key}
                              onClick={() => handleStatusChange(lead, key as Lead['status'])}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                                lead.status === key
                                  ? STATUS_COLORS[key]
                                  : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white hover:bg-slate-50'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
