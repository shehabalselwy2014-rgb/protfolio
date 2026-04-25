import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, User, Store, Phone, MapPin, MessageSquare, Loader2 } from 'lucide-react';
import { saveLead } from '../store';

interface EmployeeFormProps {
  user: { name: string; department: string };
  onLogout: () => void;
}

export default function EmployeeForm({ user, onLogout }: EmployeeFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const [form, setForm] = useState({
    merchant_name: '',
    shop_name: '',
    phone: '',
    location: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.shop_name.trim() || !form.phone.trim() || !form.location.trim()) {
      return;
    }

    setIsSubmitting(true);
    setError(false);

    try {
      await saveLead({
        employee_name: user.name,
        merchant_name: form.merchant_name.trim(),
        shop_name: form.shop_name.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        notes: form.notes.trim(),
        status: 'new',
      });

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({
          merchant_name: '',
          shop_name: '',
          phone: '',
          location: '',
          notes: '',
        });
      }, 2500);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const update = <K extends keyof typeof form>(key: K, value: typeof form[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 flex flex-col font-cairo">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-md z-10 relative">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden p-1 shadow-sm">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhOGEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHJ4PSI1IiByeT0iNSI+PC9yZWN0PjxwYXRoIGQ9Ik0xNiAybTAtMiAybTAtMi0ybTAtMnoiPjwvcGF0aD48L3N2Zz4=';
                }}
              />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">سلام باي</h1>
              <p className="text-[10px] text-blue-200">بنك السلام كابيتال</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="text-xs font-medium text-blue-100 hover:text-white px-2 py-1 transition-colors"
          >
            خروج
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto p-4 flex flex-col justify-center relative">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 text-center"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">تم تسجيل الطلب بنجاح!</h2>
              <p className="text-slate-500 text-sm">شكراً لك، تمت إضافة النقطة إلى النظام.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="flex flex-col h-full justify-between"
            >
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-5 space-y-4">
                {/* Auto-filled Info */}
                <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-900" />
                    <span className="text-sm font-bold text-slate-700">{user.name}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">اسم المحل <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Store className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={form.shop_name}
                        onChange={e => update('shop_name', e.target.value)}
                        placeholder="اسم النشاط التجاري"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">اسم التاجر</label>
                    <div className="relative">
                      <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={form.merchant_name}
                        onChange={e => update('merchant_name', e.target.value)}
                        placeholder="اسم مالك أو مدير المحل"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">رقم الهاتف <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={e => update('phone', e.target.value)}
                        placeholder="07xxxxxxxx"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all ltr text-left"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">الموقع <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={form.location}
                        onChange={e => update('location', e.target.value)}
                        placeholder="المنطقة - الشارع"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 ml-1">ملاحظات</label>
                    <div className="relative">
                      <MessageSquare className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                      <textarea
                        value={form.notes}
                        onChange={e => update('notes', e.target.value)}
                        placeholder="أي تفاصيل إضافية تساعد فريق المبيعات"
                        rows={2}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-3 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-bold text-center">
                  حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى.
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white rounded-2xl py-4 font-bold shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98] disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      إرسال الطلب
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
