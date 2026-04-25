import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, User, ShieldCheck, ArrowLeft, Store } from 'lucide-react';
import { setCurrentUser } from '../store';

interface LoginPageProps {
  onLogin: () => void;
}

const DEPARTMENTS = [
  'المالية',
  'العمليات',
  'الموارد البشرية',
  'التسويق',
  'التقنية',
  'الائتمان',
  'الخدمات المصرفية',
  'الامتثال',
  'العلاقات العامة',
  'الفروع',
  'غير ذلك',
];

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [mode, setMode] = useState<'select' | 'employee' | 'admin'>('select');
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [error, setError] = useState('');

  const handleEmployeeLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !department) {
      setError('يرجى إدخال الاسم واختيار الإدارة');
      return;
    }
    setCurrentUser({ name: name.trim(), department, role: 'employee' });
    onLogin();
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass !== 'salam2024') {
      setError('كلمة المرور غير صحيحة');
      return;
    }
    setCurrentUser({ name: 'المدير', department: 'الإدارة العامة', role: 'admin' });
    onLogin();
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-cairo">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-8 text-center bg-blue-900 text-white rounded-b-[40px] shadow-sm relative">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 p-2 shadow-lg"
            >
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhOGEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSI+PC9yZWN0PjxwYXRoIGQ9Ik0xNiAybTAtMiAybTAtMi0ybTAtMnoiPjwvcGF0aD48L3N2Zz4=';
                }}
              />
            </motion.div>
            <h1 className="text-2xl font-bold mb-1">سلام باي</h1>
            <p className="text-blue-200 text-xs">بنك السلام كابيتال</p>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {mode === 'select' && (
                <motion.div
                  key="select"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 pt-4"
                >
                  <button
                    onClick={() => { setMode('employee'); setError(''); }}
                    className="w-full bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-900 rounded-2xl p-5 flex items-center gap-4 transition-all border border-slate-200 hover:border-blue-200 group"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <Store className="w-6 h-6 text-blue-700" />
                    </div>
                    <div className="text-right flex-1">
                      <div className="font-bold">دخول كموظف</div>
                      <div className="text-xs text-slate-500 mt-1">تسجيل طلبات سلام باي</div>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </button>

                  <button
                    onClick={() => { setMode('admin'); setError(''); }}
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-2xl p-5 flex items-center gap-4 transition-all border border-slate-200 group"
                  >
                    <div className="w-12 h-12 bg-slate-200 rounded-xl flex items-center justify-center group-hover:bg-slate-300 transition-colors">
                      <ShieldCheck className="w-6 h-6 text-slate-600" />
                    </div>
                    <div className="text-right flex-1">
                      <div className="font-bold">دخول ك مدير</div>
                      <div className="text-xs text-slate-500 mt-1">إدارة ومتابعة الطلبات</div>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  </button>
                </motion.div>
              )}

              {mode === 'employee' && (
                <motion.form
                  key="employee"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleEmployeeLogin}
                  className="space-y-5 pt-2"
                >
                  <button
                    type="button"
                    onClick={() => setMode('select')}
                    className="text-slate-400 text-xs font-bold flex items-center gap-1 hover:text-blue-900 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 rotate-180" /> رجوع
                  </button>

                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-2 ml-1">اسم الموظف <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={e => { setName(e.target.value); setError(''); }}
                        placeholder="الاسم الكامل"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-2 ml-1">الإدارة / القسم <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Building2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <select
                        value={department}
                        onChange={e => { setDepartment(e.target.value); setError(''); }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 appearance-none transition-all"
                      >
                        <option value="">اختر الإدارة</option>
                        {DEPARTMENTS.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {error && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs font-bold text-center bg-red-50 p-2 rounded-lg">
                      {error}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl py-3.5 mt-2 transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
                  >
                    دخول
                  </button>
                </motion.form>
              )}

              {mode === 'admin' && (
                <motion.form
                  key="admin"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleAdminLogin}
                  className="space-y-5 pt-2"
                >
                  <button
                    type="button"
                    onClick={() => setMode('select')}
                    className="text-slate-400 text-xs font-bold flex items-center gap-1 hover:text-blue-900 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 rotate-180" /> رجوع
                  </button>

                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-2 ml-1">كلمة المرور</label>
                    <div className="relative">
                      <ShieldCheck className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="password"
                        value={adminPass}
                        onChange={e => { setAdminPass(e.target.value); setError(''); }}
                        placeholder="أدخل كلمة المرور"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all ltr"
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs font-bold text-center bg-red-50 p-2 rounded-lg">
                      {error}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl py-3.5 mt-2 transition-all shadow-lg shadow-slate-800/20 active:scale-[0.98]"
                  >
                    دخول ك مدير
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}