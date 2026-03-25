import CardSummary from '../common/CardSummary';

export default function Dashboard() {
  const summaryData = [
    { title: 'Total Products', value: '248', icon: 'bi-box-seam', color: 'primary' },
    { title: 'Low Stock', value: '17', icon: 'bi-exclamation-triangle', color: 'warning' },
    { title: 'Out of Stock', value: '5', icon: 'bi-x-circle', color: 'danger' },
    { title: 'Total Value', value: '45,820 Birr', icon: 'bi-currency-dollar', color: 'success' },
  ];

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      
      <div className="row g-4">
        {summaryData.map((item, index) => (
          <div className="col-md-3" key={index}>
            <CardSummary {...item} />
          </div>
        ))}
      </div>

      {/* More dashboard content can be added here */}
    </div>
  );
}