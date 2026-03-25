import { Card, Button, Table, Badge, Row, Col } from 'react-bootstrap';
import { Download, ArrowDownCircle, ArrowUpCircle, ExclamationTriangleFill } from 'react-bootstrap-icons';

// Fake stats (replace with real data/API later)
const stats = {
  totalIn: 320,
  totalOut: 245,
  netChange: 75,
  lowStockAlerts: 12,
};

// Fake recent logs (stock movements)
const recentLogs = [
  { id: 1, date: '2026-03-09', type: 'In', product: 'Laptop Dell XPS 13', quantity: 20, user: 'Naol', note: 'Purchase from supplier' },
  { id: 2, date: '2026-03-08', type: 'Out', product: 'Wireless Mouse', quantity: 5, user: 'Admin', note: 'Sale order #45' },
  { id: 3, date: '2026-03-07', type: 'In', product: 'A4 Notebook', quantity: 100, user: 'Naol', note: 'Restock' },
  { id: 4, date: '2026-03-06', type: 'Out', product: 'USB-C Cable', quantity: 10, user: 'Naol', note: 'Delivery to client' },
  { id: 5, date: '2026-03-05', type: 'In', product: 'Office Chair', quantity: 8, user: 'Admin', note: 'New shipment' },
];

export default function ReportsPage() {
  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
        <h2 className="mb-0 fw-bold text-dark">Reports & Analytics</h2>
        <Button variant="outline-primary">
          <Download className="me-2" /> Export Report
        </Button>
      </div>

      {/* Stats Cards */}
      <Row className="g-4 mb-5">
        <Col xs={12} sm={6} lg={3}>
          <Card className="shadow border-0 h-100 hover-lift">
            <Card.Body className="text-center">
              <div className="mb-3">
                <ArrowDownCircle className="text-success fs-1" />
              </div>
              <h6 className="text-muted mb-1">Total Stock In</h6>
              <h3 className="fw-bold text-success">{stats.totalIn}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="shadow border-0 h-100 hover-lift">
            <Card.Body className="text-center">
              <div className="mb-3">
                <ArrowUpCircle className="text-danger fs-1" />
              </div>
              <h6 className="text-muted mb-1">Total Stock Out</h6>
              <h3 className="fw-bold text-danger">{stats.totalOut}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="shadow border-0 h-100 hover-lift">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-arrow-left-right text-primary fs-1"></i>
              </div>
              <h6 className="text-muted mb-1">Net Change</h6>
              <h3 className="fw-bold text-primary">+{stats.netChange}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="shadow border-0 h-100 hover-lift">
            <Card.Body className="text-center">
              <div className="mb-3">
                <ExclamationTriangleFill className="text-warning fs-1" />
              </div>
              <h6 className="text-muted mb-1">Low Stock Alerts</h6>
              <h3 className="fw-bold text-warning">{stats.lowStockAlerts}</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Activity Log */}
      <Card className="shadow border-0">
        <Card.Header className="bg-white border-bottom d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Recent Stock Movements (Last 7 Days)</h5>
          <Button variant="outline-secondary" size="sm">
            View All
          </Button>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>User</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {recentLogs.map(log => (
                  <tr key={log.id}>
                    <td>{log.date}</td>
                    <td>
                      <Badge bg={log.type === 'In' ? 'success' : 'danger'}>
                        {log.type}
                      </Badge>
                    </td>
                    <td className="fw-medium">{log.product}</td>
                    <td>{log.quantity}</td>
                    <td>{log.user}</td>
                    <td className="text-muted">{log.note}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      {/* Footer Info */}
      <div className="alert alert-info mt-5 text-center" role="alert">
        <i className="bi bi-info-circle me-2"></i>
        More detailed reports, charts, and filters coming soon!
      </div>
    </div>
  );
}