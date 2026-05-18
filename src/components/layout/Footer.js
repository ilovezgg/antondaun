import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const FooterContainer = styled.footer`
  background: #F9FBF9;
  border-top: 1px solid #DCE5DE;
  padding: 80px 0 40px;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 60px;
  padding-bottom: 60px;
  border-bottom: 1px solid #DCE5DE;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FooterSection = styled.div`
  h3 {
    color: #0D1F12;
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 24px;
  }
  
  p {
    color: #4B5D51;
    font-size: 15px;
    line-height: 1.6;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  a {
    color: #4B5D51;
    text-decoration: none;
    font-size: 15px;
    transition: color 0.2s ease;
    
    &:hover {
      color: #00D460;
    }
  }
`;

const Logo = styled(Link)`
  display: inline-block;
  margin-bottom: 24px;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -1px;
  color: #0D1F12;
  text-decoration: none;
`;

const BottomBar = styled.div`
  padding-top: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #9EAE9E;
  font-size: 13px;
  
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const Footer = () => {
  const footerLinks = {
    курсы: [
      { name: 'Все курсы', path: '/courses' },
      { name: 'Программирование', path: '/courses' },
      { name: 'Дизайн', path: '/courses' },
      { name: 'Маркетинг', path: '/courses' },
    ],
    компания: [
      { name: 'О нас', path: '/about' },
      { name: 'Отзывы', path: '/reviews' },
      { name: 'Контакты', path: '/contacts' },
    ],
    контакты: [
      'info@korochki.est',
      '+7 (123) 555-55-55',
      'Великий Новгород, Россия',
      'Пн-Пт: 9:00 - 18:00',
    ]
  };

  return (
    <FooterContainer>
      <Wrapper>
        <FooterGrid>
          <FooterSection>
            <Logo to="/">KOROCHKI.EST</Logo>
            <p>
              Образовательная платформа для получения востребованных навыков. 
              Учим практике, а не теории.
            </p>
          </FooterSection>

          <FooterSection>
            <h3>Курсы</h3>
            <FooterLinks>
              {footerLinks.курсы.map((link, i) => (
                <Link key={i} to={link.path}>{link.name}</Link>
              ))}
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <h3>Компания</h3>
            <FooterLinks>
              {footerLinks.компания.map((link, i) => (
                <Link key={i} to={link.path}>{link.name}</Link>
              ))}
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <h3>Связь</h3>
            <FooterLinks>
              {footerLinks.контакты.map((item, i) => (
                <div key={i} style={{color: '#4B5D51'}}>{item}</div>
              ))}
            </FooterLinks>
          </FooterSection>
        </FooterGrid>

        <BottomBar>
          <div>© 2024 Korochki.est</div>
          <div>Сделано для людей</div>
        </BottomBar>
      </Wrapper>
    </FooterContainer>
  );
};

export default Footer;