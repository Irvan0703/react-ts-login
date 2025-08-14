import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../app/features/auth/slice';
import type { AppDispatch, RootState } from '../app/store';
import { Button, Form, Card, Container, FloatingLabel, Row, Col, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token, loading, error } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:3000/auth/google';
  };

  useEffect(() => {
    if (!loading && user && token) {
      navigate('/');
    }
  }, [user, token, loading, navigate]);

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Row className="w-100 justify-content-center">
        <Col style={{ maxWidth: '400px' }}>
          <Card className="shadow">
            <Card.Body className="px-3 py-4">
              <h4 className="text-center mb-4">Login</h4>

              {error && <Alert variant="danger" className="text-center">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <FloatingLabel label="Email address" className="mb-3">
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    disabled={loading}
                  />
                </FloatingLabel>

                <FloatingLabel label="Password" className="mb-3">
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    disabled={loading}
                  />
                </FloatingLabel>

                <div className="d-grid">
                  <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                  </Button>

                  {/* Tombol Google OAuth */}
                  <Button 
                    variant="outline-danger" 
                    onClick={handleGoogleLogin}
                    disabled={loading}
                  >
                    <i className="bi bi-google me-2"></i> Login with Google
                  </Button>
                </div>
              </Form>

              <p className="text-center mt-3 mb-0">
                Don't have an account? <Link to="/register">Register here</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
