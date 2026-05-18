import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #F9FBF9;
  border-bottom: 1px solid #DCE5DE;
  z-index: 1000;
  height: 72px;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
`;

const Logo = styled(Link)`
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.5px;
  color: #0D1F12;
  text-decoration: none;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 40px;
  align-items: center;
  @media (max-width: 768px) { display: none; }
`;

const NavLink = styled(Link)`
  color: ${props => props.$active ? '#0D1F12' : '#4B5D51'};
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.2s ease;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 100%;
    height: 1px;
    background: #00D460;
    transform: scaleX(${props => props.$active ? 1 : 0});
    transition: transform 0.2s ease;
  }
  
  &:hover {
    color: #0D1F12;
    &::after { transform: scaleX(1); }
  }
`;

const AuthSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  @media (max-width: 768px) { display: none; }
`;

const AuthButton = styled(Link)`
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
  
  &.login {
    color: #0D1F12;
    border: 1px solid #0D1F12;
    &:hover { background: #F1F5F2; }
  }
  
  &.register {
    background: #0D1F12;
    color: #F9FBF9;
    border: 1px solid #0D1F12;
    &:hover { background: #00D460; border-color: #00D460; }
  }
`;

const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  background: #0D1F12;
  color: #F9FBF9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 50%;
`;

const UserDropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 12px;
  background: #F9FBF9;
  border: 1px solid #DCE5DE;
  min-width: 200px;
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 14px 16px;
  color: #4B5D51;
  text-decoration: none;
  font-size: 14px;
  border-bottom: 1px solid #EDF2EE;
  &:hover { color: #0D1F12; background: #F1F5F2; }
  &:last-child { border-bottom: none; }
`;

const LogoutButton = styled.button`
  width: 100%;
  padding: 14px 16px;
  background: none;
  border: none;
  color: #FF3D00;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  &:hover { background: #F1F5F2; }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  @media (max-width: 768px) { display: block; }
`;

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, userData, logout } = useAuth();
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getInitials = () => {
    if (userData?.displayName) return userData.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    return currentUser?.email?.[0]?.toUpperCase() || 'U';
  };

  const navItems = [
    { path: '/courses', name: 'Курсы' },
    { path: '/about', name: 'О нас' },
    { path: '/reviews', name: 'Отзывы' },
    { path: '/contacts', name: 'Контакты' },
  ];

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">KOROCHKI.EST</Logo>
        <NavLinks>
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} $active={location.pathname === item.path}>
              {item.name}
            </NavLink>
          ))}
        </NavLinks>
        <AuthSection>
          {currentUser ? (
            <div style={{position: 'relative'}} ref={userMenuRef}>
              <UserAvatar onClick={() => setUserDropdownOpen(!userDropdownOpen)}>{getInitials()}</UserAvatar>
              {userDropdownOpen && (
                <UserDropdown>
                  {currentUser.email === 'admin@admin.da' && <DropdownItem to="/admin">Админ панель</DropdownItem>}
                  <DropdownItem to="/dashboard">Кабинет</DropdownItem>
                  <DropdownItem to="/profile">Профиль</DropdownItem>
                  <LogoutButton onClick={handleLogout}>Выйти</LogoutButton>
                </UserDropdown>
              )}
            </div>
          ) : (
            <>
              <AuthButton to="/login" className="login">Войти</AuthButton>
              <AuthButton to="/register" className="register">Регистрация</AuthButton>
            </>
          )}
        </AuthSection>
        <MobileMenuButton onClick={() => setMobileMenuOpen(true)}>☰</MobileMenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;