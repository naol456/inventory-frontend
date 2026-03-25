export default function CardSummary({ title, value, icon, color, trend }) {
  const trendColor = trend.startsWith('+') ? 'text-success' : 'text-danger';

  return (
    <div className={`card border-0 shadow-sm h-100 hover-lift`}>
      <div className={`card-body text-white bg-gradient-${color}`}>
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h6 className="mb-1 opacity-75">{title}</h6>
            <h3 className="mb-0 fw-bold">{value}</h3>
          </div>
          <i className={`bi {icon} fs-1 opacity-50`}></i>
        </div>
        <small className={`mt-2 d-block {trendColor}`}>
          {trend} this month
        </small>
      </div>
    </div>
  );
}