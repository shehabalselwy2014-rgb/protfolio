export default function StatsCards({ stats }: { stats: any }) {
  return (
    <div className="cards">
      <div className="mini">
        <div className="k">الإجمالي</div>
        <div className="v">{stats.total}</div>
      </div>
      <div className="mini warn">
        <div className="k">جديد</div>
        <div className="v">{stats.newCount}</div>
      </div>
      <div className="mini info">
        <div className="k">تم الإرسال</div>
        <div className="v">{stats.sent}</div>
      </div>
      <div className="mini ok">
        <div className="k">تم التفعيل</div>
        <div className="v">{stats.activated}</div>
      </div>
      <div className="mini danger">
        <div className="k">مشكلة تقنية</div>
        <div className="v">{stats.tech}</div>
      </div>
    </div>
  );
}
