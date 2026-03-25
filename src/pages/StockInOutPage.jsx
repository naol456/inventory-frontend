import { useState } from 'react';
import { Form, Button, Card, Alert, Row, Col, InputGroup } from 'react-bootstrap';
import { CheckCircleFill, ExclamationTriangleFill } from 'react-bootstrap-icons';

// Fake products list (later from API)
const fakeProducts = [
  { id: 1, name: 'Laptop Dell XPS 13' },
  { id: 2, name: 'Wireless Mouse Logitech' },
  { id: 3, name: 'USB-C Cable 2m' },
  { id: 4, name: 'Ergonomic Office Chair' },
  { id: 5, name: 'A4 Notebook 100 pages' },
];

export default function StockInOutPage() {
  const [formType, setFormType] = useState('in'); // 'in' or 'out'
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!selectedProduct) {
      setErrorMessage('Please select a product');
      return;
    }
    if (!quantity || quantity <= 0) {
      setErrorMessage('Please enter a valid quantity');
      return;
    }

    // Fake submission (later send to API)
    const action = formType === 'in' ? 'Stock In' : 'Stock Out';
    setSuccessMessage(`${action} recorded successfully: ${quantity} units of ${selectedProduct}`);

    // Reset form
    setSelectedProduct('');
    setQuantity('');
    setNotes('');
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          {/* Header */}
          <h2 className="mb-4 fw-bold text-dark text-center">Stock In / Out</h2>

          {/* Toggle In/Out */}
          <div className="d-flex justify-content-center mb-4">
            <div className="btn-group btn-group-lg" role="group">
              <button
                type="button"
                className={`btn ${formType === 'in' ? 'btn-success' : 'btn-outline-success'}`}
                onClick={() => setFormType('in')}
              >
                Stock In
              </button>
              <button
                type="button"
                className={`btn ${formType === 'out' ? 'btn-danger' : 'btn-outline-danger'}`}
                onClick={() => setFormType('out')}
              >
                Stock Out
              </button>
            </div>
          </div>

          {/* Form Card */}
          <Card className="shadow border-0">
            <Card.Body className="p-4 p-md-5">
              {successMessage && (
                <Alert variant="success" dismissible onClose={() => setSuccessMessage('')}>
                  <CheckCircleFill className="me-2" /> {successMessage}
                </Alert>
              )}

              {errorMessage && (
                <Alert variant="danger" dismissible onClose={() => setErrorMessage('')}>
                  <ExclamationTriangleFill className="me-2" /> {errorMessage}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row className="g-4">
                  {/* Product Selection */}
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">Select Product *</Form.Label>
                      <Form.Select
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        required
                        size="lg"
                      >
                        <option value="">-- Choose a product --</option>
                        {fakeProducts.map(prod => (
                          <option key={prod.id} value={prod.name}>
                            {prod.name}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  {/* Quantity */}
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">Quantity *</Form.Label>
                      <InputGroup size="lg">
                        <InputGroup.Text>
                          {formType === 'in' ? <i className="bi bi-arrow-down-circle"></i> : <i className="bi bi-arrow-up-circle"></i>}
                        </InputGroup.Text>
                        <Form.Control
                          type="number"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          min="1"
                          required
                        />
                      </InputGroup>
                    </Form.Group>
                  </Col>

                  {/* Notes */}
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label className="fw-semibold">Notes / Reference</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Optional: Invoice #, supplier name, reason for stock out, etc."
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Submit */}
                <div className="d-grid gap-2 mt-5">
                  <Button
                    variant={formType === 'in' ? 'success' : 'danger'}
                    type="submit"
                    size="lg"
                    className="fw-bold"
                  >
                    {formType === 'in' ? (
                      <>
                        <i className="bi bi-arrow-down-circle me-2"></i>Record Stock In
                      </>
                    ) : (
                      <>
                        <i className="bi bi-arrow-up-circle me-2"></i>Record Stock Out
                      </>
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          {/* Quick Info */}
          <div className="alert alert-info mt-4 text-center" role="alert">
            <i className="bi bi-info-circle me-2"></i>
            Stock changes will update product quantities automatically in real system.
          </div>
        </div>
      </div>
    </div>
  );
}