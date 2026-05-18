import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';

const Container = styled.div`
  padding-top: 100px;
  padding-bottom: 80px;
  max-width: 800px;
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
`;

const Header = styled.div`
  margin-bottom: 48px;
  padding-bottom: 32px;
  border-bottom: 1px solid #111111;
`;

const Title = styled.h1`
  font-size: 40px;
  font-weight: 500;
  letter-spacing: -1px;
  margin-bottom: 12px;
`;

const Subtitle = styled.p`
  color: #888888;
  font-size: 16px;
`;

const Card = styled.div`
  background-color: #0a0a0a;
  border: 1px solid #222222;
  padding: 48px;
  
  @media (max-width: 768px) {
    padding: 32px;
  }
`;

const AvatarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid #111111;
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  background-color: #111111;
  border: 1px solid #333333;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 500;
`;

const AvatarInfo = styled.div`
  flex: 1;
`;

const AvatarName = styled.h3`
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 8px;
`;

const AvatarEmail = styled.p`
  color: #888888;
  font-size: 14px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 28px;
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
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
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

const Message = styled.div`
  padding: 12px 16px;
  margin-bottom: 24px;
  font-size: 14px;
  text-align: center;
  background-color: ${props => props.type === 'error' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.05)'};
  border: 1px solid ${props => props.type === 'error' ? '#ff8888' : '#ffffff'};
  color: ${props => props.type === 'error' ? '#ff8888' : '#ffffff'};
`;

const Profile = () => {
  const { currentUser, userData, updateUserProfile } = useAuth();
  const [formData, setFormData] = useState({
    displayName: userData?.displayName || '',
    phone: userData?.phone || ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await updateUserProfile(formData);
      setMessage({ type: 'success', text: 'Profile updated successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const getInitials = () => {
    if (userData?.displayName) {
      return userData.displayName
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return currentUser?.email?.[0]?.toUpperCase() || 'U';
  };

  return (
    <Container>
      <Header>
        <Title>Настройки профиля</Title>
        <Subtitle>Ваша информация профиля</Subtitle>
      </Header>

      <Card>
        <AvatarSection>
          <Avatar>{getInitials()}</Avatar>
          <AvatarInfo>
            <AvatarName>{userData?.displayName || 'Student'}</AvatarName>
            <AvatarEmail>{currentUser?.email}</AvatarEmail>
          </AvatarInfo>
        </AvatarSection>

        {message.text && (
          <Message type={message.type}>{message.text}</Message>
        )}

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Почта</Label>
            <Input
              type="email"
              value={currentUser?.email || ''}
              disabled
            />
          </FormGroup>

          <FormGroup>
            <Label>Full Name</Label>
            <Input
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              placeholder="Введите ваше полное имя"
            />
          </FormGroup>

          <FormGroup>
            <Label>Phone Number</Label>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+7 (999) 123-45-67"
            />
          </FormGroup>

          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Profile;