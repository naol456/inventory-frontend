import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Alert, InputGroup } from 'react-bootstrap';
import { EnvelopeFill, LockFill, ArrowRight } from 'react-bootstrap-icons';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Fake login delay (simulate API call)
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Simple validation
    if (!email || !password) {
      setError('Please enter both email and password');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    // Fake successful login – later replace with real auth
    navigate('/dashboard');
    setLoading(false);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-gradient">
      <style>{`
        .bg-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .login-card {
          max-width: 420px;
          width: 100%;
          border-radius: 16px;
          overflow: hidden;
        }
        .input-group-text {
          background-color: #f8f9fa;
        }
      `}</style>

      <Card className="login-card shadow-lg border-0">
        <Card.Body className="p-5 p-md-5">
          {/* Logo / Title */}
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary mb-1">Inventory Managment</h2>
            <p className="text-muted">Sign in to manage your stock</p>
          </div>

          {/* Error Message */}
          {error && (
            <Alert variant="danger" dismissible onClose={() => setError('')} className="mb-4">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {/* Email Field */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Email address</Form.Label>
              <InputGroup size="lg">
                <InputGroup.Text>
                  <EnvelopeFill />
                </InputGroup.Text>
                <Form.Control
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </InputGroup>
            </Form.Group>

            {/* Password Field */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Password</Form.Label>
              <InputGroup size="lg">
                <InputGroup.Text>
                  <LockFill />
                </InputGroup.Text>
                <Form.Control
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </InputGroup>
            </Form.Group>

            {/* Remember Me & Forgot Password */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <Form.Check
                type="checkbox"
                label="Remember me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="fw-medium"
              />
              <a href="#" className="text-primary small fw-medium text-decoration-none">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <Button
              variant="primary"
              type="submit"
              size="lg"
              className="w-100 fw-bold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Signing In...
                </>
              ) : (
                <>
                  Sign In <ArrowRight className="ms-2" />
                </>
              )}
            </Button>
          </Form>

          {/* Sign Up Link */}
          <div className="text-center mt-4">
            <p className="text-muted small">
              Don't have an account?{' '}
              <a href="#" className="text-primary fw-medium text-decoration-none">
                Sign up
              </a>
            </p>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}