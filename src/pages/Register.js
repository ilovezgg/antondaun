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
  max-width: 520px;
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

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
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
  border: 1px solid ${props => props.error ? '#ff4444' : '#222222'};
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
  color: #ff8888;
  font-size: 14px;
  text-align: center;
`;

const SuccessMessage = styled.div`
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  padding: 12px 16px;
  color: #ffffff;
  font-size: 14px;
  text-align: center;
`;

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setSuccess('');
    
    try {
      const result = await signup(formData.email, formData.password, {
        firstName: formData.firstName,
        lastName: formData.lastName
      });
      
      if (result.success) {
        setSuccess('Account created successfully! Redirecting...');
        setTimeout(() => {
          navigate('/courses');
        }, 2000);
      } else {
        if (result.error?.code === 'auth/email-already-in-use') {
          setErrors({ email: 'Email already in use' });
        } else {
          setErrors({ general: 'Failed to create account. Please try again.' });
        }
      }
    } catch (err) {
      setErrors({ general: 'An error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.firstName && formData.lastName && 
    formData.email && formData.password && formData.confirmPassword &&
    Object.keys(errors).filter(key => errors[key] && key !== 'general').length === 0;

  return (
    <Container>
      <Card>
        <Title>Create Account</Title>
        <Subtitle>Start your learning journey today</Subtitle>
        
        <Form onSubmit={handleSubmit}>
          {errors.general && <ErrorMessage>{errors.general}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}
          
          <FormRow>
            <FormGroup>
              <Label>First Name</Label>
              <Input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Ivan"
                error={errors.firstName}
              />
              {errors.firstName && <span style={{ color: '#ff8888', fontSize: '12px' }}>{errors.firstName}</span>}
            </FormGroup>
            
            <FormGroup>
              <Label>Last Name</Label>
              <Input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Ivanov"
                error={errors.lastName}
              />
              {errors.lastName && <span style={{ color: '#ff8888', fontSize: '12px' }}>{errors.lastName}</span>}
            </FormGroup>
          </FormRow>
          
          <FormGroup>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              error={errors.email}
            />
            {errors.email && <span style={{ color: '#ff8888', fontSize: '12px' }}>{errors.email}</span>}
          </FormGroup>
          
          <FormGroup>
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              error={errors.password}
            />
            {errors.password && <span style={{ color: '#ff8888', fontSize: '12px' }}>{errors.password}</span>}
          </FormGroup>
          
          <FormGroup>
            <Label>Confirm Password</Label>
            <Input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              error={errors.confirmPassword}
            />
            {errors.confirmPassword && <span style={{ color: '#ff8888', fontSize: '12px' }}>{errors.confirmPassword}</span>}
          </FormGroup>
          
          <Button type="submit" disabled={loading || !isFormValid}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </Form>
        
        <Footer>
          Already have an account?
          <StyledLink to="/login">Sign In</StyledLink>
        </Footer>
      </Card>
    </Container>
  );
};

export default Register;