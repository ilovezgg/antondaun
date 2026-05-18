import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Container = styled.div`
  background: #F9FBF9;
  color: #0D1F12;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

const Hero = styled.section`
  padding: 140px 0 100px;
  border-bottom: 1px solid #DCE5DE;
`;

const HeroTitle = styled.h1`
  font-size: clamp(48px, 7vw, 88px);
  font-weight: 400;
  letter-spacing: -3px;
  line-height: 1;
  max-width: 900px;
`;

const Section = styled.section`
  padding: 100px 0;
  border-bottom: 1px solid #DCE5DE;
  
  &:last-child {
    border-bottom: none;
  }
`;

const SectionLabel = styled.div`
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #00C853;
  margin-bottom: 40px;
  font-weight: 600;
`;

const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const LargeText = styled.p`
  font-size: 28px;
  line-height: 1.4;
  font-weight: 400;
`;

const Text = styled.p`
  font-size: 18px;
  line-height: 1.7;
  color: #4B5D51;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatItem = styled.div``;

const StatNumber = styled.div`
  font-size: 56px;
  font-weight: 400;
  line-height: 1;
  margin-bottom: 8px;
  color: #00C853;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #4B5D51;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 60px;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const TeamCard = styled.div``;

const TeamName = styled.h3`
  font-size: 22px;
  font-weight: 500;
  margin-bottom: 4px;
`;

const TeamRole = styled.div`
  font-size: 14px;
  color: #00C853;
  margin-bottom: 16px;
`;

const TeamBio = styled.p`
  color: #4B5D51;
  font-size: 16px;
  line-height: 1.6;
`;

const CtaSection = styled.section`
  padding: 100px 0;
  background: #0D1F12;
  color: #F9FBF9;
  margin: 0 -24px;
  padding-left: 24px;
  padding-right: 24px;
`;

const CtaTitle = styled.h2`
  font-size: 48px;
  font-weight: 400;
  letter-spacing: -2px;
  margin-bottom: 32px;
  max-width: 600px;
`;

const CtaButton = styled(Link)`
  display: inline-block;
  padding: 18px 0;
  color: #F9FBF9;
  font-size: 18px;
  border-bottom: 1px solid #00C853;
  transition: all 0.2s ease;
  
  &:hover {
    color: #00C853;
  }
`;

const About = () => {
  const stats = [
    { number: '10k+', label: 'Студентов' },
    { number: '150+', label: 'Курсов' },
    { number: '50+', label: 'Экспертов' },
    { number: '95%', label: 'Завершают курсы' }
  ];

  const team = [
    { name: 'Анна Петрова', role: 'Основатель и CEO', bio: '15 лет в образовательных технологиях. Строит продукты, которые реально учат.' },
    { name: 'Максим Иванов', role: 'CTO', bio: 'Архитектор платформы. Фокус на скорости и стабильности.' },
    { name: 'Елена Смирнова', role: 'Руководитель образования', bio: 'Разрабатывает программы с упором на практику, а не теорию.' }
  ];

  return (
    <Container>
      <Wrapper>
        <Hero>
          <HeroTitle>Образование без воды. Только навыки, которые работают.</HeroTitle>
        </Hero>

        <Section>
          <TwoColGrid>
            <div>
              <SectionLabel>Миссия</SectionLabel>
              <LargeText>Делаем качественное обучение доступным. Без инфоцыганства и кредитов на 100 лет.</LargeText>
            </div>
            <Text>
              Мы создаём курсы с экспертами из индустрии. Каждый урок — это практика. Каждый проект — в портфолио. 
              Никаких часов лекций ради галочки. Только то, что поможет найти работу или вырасти в должности.
            </Text>
          </TwoColGrid>
        </Section>

        <Section>
          <SectionLabel>В цифрах</SectionLabel>
          <StatsGrid>
            {stats.map((stat, i) => (
              <StatItem key={i}>
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatItem>
            ))}
          </StatsGrid>
        </Section>

        <Section>
          <SectionLabel>Команда</SectionLabel>
          <TeamGrid>
            {team.map((member, i) => (
              <TeamCard key={i}>
                <TeamName>{member.name}</TeamName>
                <TeamRole>{member.role}</TeamRole>
                <TeamBio>{member.bio}</TeamBio>
              </TeamCard>
            ))}
          </TeamGrid>
        </Section>
      </Wrapper>

      <CtaSection>
        <Wrapper>
          <CtaTitle>Готов начать учиться по-настоящему?</CtaTitle>
          <CtaButton to="/courses">Смотреть все курсы →</CtaButton>
        </Wrapper>
      </CtaSection>
    </Container>
  );
};

export default About;