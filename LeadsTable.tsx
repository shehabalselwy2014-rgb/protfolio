import { useState } from "react";

export type LeadRow = {
  id: string;
  merchant_name: string;
  business_type: string;
  service_status: string;
  customer_phone: string;
  address: string;
  employee_name: string;
  department: string;
  follow_status: "new" | "sent" | "in_progress" | "activated" | "rejected";
  assigned_to?: string | null;
  assigned_at?: string | null;
  notes?: string | null;
  created_at: string;
};

const followOptions = [
  { v: "new", t: "جديد" },
  { v: "sent", t: "تم الإرسال" },
  { v: "in_progress", t: "تحت المتابعة" },
  { v: "activated", t: "تم التفعيل" },
  { v: "rejected", t: "مرفوض" }
] as const;

export default function LeadsTable({
  rows,
  onUpdate
}: {
  rows: LeadRow[];
  onUpdate: (id: string, patch: Partial<LeadRow>) => Promise<void>;
}) {
  const [busyId, setBusyId] = useState<string | null>(null);

  async function setStatus(id: string, follow_status: LeadRow["follow_status"]) {
    setBusyId(id);
    await onUpdate(id, { follow_status });
    setBusyId(null);
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table className="table">
        <thead>
          <tr>
            <th>المحل</th>
            <th>النوع</th>
            <th>حالة الخدمة</th>
            <th>الهاتف</th>
            <th>العنوان</th>
            <th>الموظف</th>
            <th>المتابعة</th>
            <th>المندوب</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.merchant_name}</td>
              <td>{r.business_type}</td>
              <td>{r.service_status}</td>
              <td dir="ltr" style={{ textAlign: 'right' }}>{r.customer_phone}</td>
              <td className="small">{r.address}</td>
              <td className="small">{r.employee_name} / {r.department}</td>

              <td>
                <select value={r.follow_status} onChange={(e)=>setStatus(r.id, e.target.value as any)} disabled={busyId===r.id}>
                  {followOptions.map(o => <option key={o.v} value={o.v}>{o.t}</option>)}
                </select>
              </td>

              <td>
                <input
                  value={r.assigned_to || ""}
                  placeholder="اسم المندوب"
                  onChange={(e)=>onUpdate(r.id, { assigned_to: e.target.value })}
                  disabled={busyId===r.id}
                  style={{ width: '120px' }}
                />
              </td>

              <td>
                <button
                  className="ghost"
                  disabled={busyId===r.id || r.follow_status !== 'new'}
                  style={{ marginTop: 0, padding: '8px' }}
                  onClick={async ()=>{
                    setBusyId(r.id);
                    await onUpdate(r.id, { follow_status: "sent", assigned_at: new Date().toISOString() as any });
                    setBusyId(null);
                  }}
                >
                  {busyId===r.id ? "..." : "إرسال للمندوب"}
                </button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={9} className="muted" style={{ textAlign: 'center' }}>لا توجد نتائج</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
