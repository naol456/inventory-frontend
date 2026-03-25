import { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import CardSummary from '../components/common/CardSummary';

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 992);

  // Auto-collapse on mobile resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 992) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fake summary data
  const summary = [
    { title: 'Total Products', value: '248', icon: 'bi-box-seam', color: 'primary', trend: '+12%' },
    { title: 'Low Stock', value: '17', icon: 'bi-exclamation-triangle', color: 'warning', trend: '+5%' },
    { title: 'Out of Stock', value: '5', icon: 'bi-x-circle', color: 'danger', trend: '-2%' },
    { title: 'Total Value', value: '45,820 Birr', icon: 'bi-currency-dollar', color: 'success', trend: '+8.5%' },
  ];

  return (
    <div className="d-flex min-vh-100">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content – pushed by sidebar width */}
      <div
        className="flex-grow-1 d-flex flex-column"
        style={{
          marginLeft: sidebarOpen ? '280px' : '0',
          transition: 'margin-left 0.3s ease',
        }}
      >
        {/* Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Full-screen content */}
        <main className="flex-grow-1 bg-light">
          <div className="container-fluid py-4 px-3 px-md-4 px-lg-5">
            <h2 className="mb-4 fw-bold">Dashboard Overview</h2>

            {/* Summary Cards */}
            <div className="row g-4 mb-5">
              {summary.map((item, index) => (
                <div className="col-12 col-sm-6 col-lg-3" key={index}>
                  <CardSummary {...item} />
                </div>
              ))}
            </div>

            {/* More sections */}
            <div className="row g-4">
              <div className="col-12">
                <div className="card shadow-sm">
                  <div className="card-header bg-white">
                    <h5 className="mb-0">Recent Activity</h5>
                  </div>
                  <div className="card-body">
                    <p className="text-muted">Stock logs will appear here.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}