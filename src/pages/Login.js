import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 32px 60px;
`;

const Card = styled.div`
  max-width: 440px;
  width: 100%;
  background-color: #0a0a0a;
  border: 1px solid #222222;
  padding: 48px 40px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 500;
  letter-spacing: -1px;
  margin-bottom: 12px;
  text-align: center;
`;

const Subtitle = styled.p`
  color: #888888;
  font-size: 14px;
  text-align: center;
  margin-bottom: 40px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 14px 16px;
  background-color: #111111;
  border: 1px solid #222222;
  color: #ffffff;
  font-size: 16px;
  
  &:focus {
    outline: none;
    border-color: #444444;
  }
  
  &::placeholder {
    color: #555555;
  }
`;

const Button = styled.button`
  padding: 14px;
  background-color: #ffffff;
  color: #000000;
  font-size: 16px;
  font-weight: 500;
  border: none;
  transition: all 0.3s ease;
  margin-top: 8px;
  
  &:hover {
    background-color: #cccccc;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Footer = styled.div`
  text-align: center;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #111111;
  color: #888888;
  font-size: 14px;
`;

const StyledLink = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  margin-left: 8px;
  
  &:hover {
    text-decoration: underline;
  }
`;

const ErrorMessage = styled.div`
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  padding: 12px 16px;
  color: #ffffff;
  font-size: 14px;
  text-align: center;
`;

const ForgotLink = styled(Link)`
  font-size: 13px;
  color: #888888;
  text-align: right;
  margin-top: 4px;
  
  &:hover {
    color: #ffffff;
  }
`;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(email, password);
      
      if (result.success) {
        if (email === 'admin@admin.da') {
          navigate('/admin');
        } else {
          navigate('/courses');
        }
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card>
        <Title>Sign In</Title>
        <Subtitle>Access your account</Subtitle>
        
        <Form onSubmit={handleSubmit}>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          
          <FormGroup>
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label>Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <ForgotLink to="/forgot-password">Forgot password?</ForgotLink>
          </FormGroup>
          
          <Button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </Form>
        
        <Footer>
          Don't have an account?
          <StyledLink to="/register">Create account</StyledLink>
        </Footer>
      </Card>
    </Container>
  );
};

export default Login;