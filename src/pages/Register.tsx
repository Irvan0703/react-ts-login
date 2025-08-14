import { useState } from 'react';
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../app/features/auth/slice';
import type { AppDispatch, RootState } from '../app/store';
import { Button, Form, Card, Container, FloatingLabel, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Register() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, error } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(register({ email, password, name }));
  };

  const navigate = useNavigate()

  useEffect(() => {
   if (user) {
     navigate('/login')
   }
  }, [user, navigate])

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Row className="w-100 justify-content-center">
        <Col style={{ maxWidth: '600px' }}>
          <Card className="shadow">
            <Card.Header className="text-center">Register</Card.Header>
            <Card.Body>
              {error && <p className="text-danger text-center">{error}</p>}
              <Form onSubmit={handleSubmit}>
                <FloatingLabel label="Name" className="mb-3">
                  <Form.Control
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    required
                  />
                </FloatingLabel>

                <FloatingLabel label="Email address" className="mb-3">
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                  />
                </FloatingLabel>

                <FloatingLabel label="Password" className="mb-4">
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                  />
                </FloatingLabel>

                <div className="d-grid">
                  <Button type="submit" variant="success" disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                  </Button>
                </div>
              </Form>

              <p className="text-center mt-3">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
