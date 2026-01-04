export default function StatCard({ label, value, className }) {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <p className={`stat-value ${className}`}>{value} MAD</p>
    </div>
  );
}
