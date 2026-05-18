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
  padding: 140px 0 120px;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 60px;
  align-items: end;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 100px 0 80px;
  }
`;

const HeroTitle = styled.h1`
  font-size: clamp(48px, 7vw, 96px);
  font-weight: 400;
  letter-spacing: -4px;
  line-height: 0.95;
`;

const HeroSide = styled.div``;

const HeroText = styled.p`
  font-size: 18px;
  color: #4B5D51;
  line-height: 1.6;
  margin-bottom: 32px;
`;

const PrimaryButton = styled(Link)`
  display: inline-block;
  padding: 18px 32px;
  background: #00C853;
  color: #F9FBF9;
  font-weight: 600;
  font-size: 16px;
  transition: background 0.2s ease;
  
  &:hover {
    background: #00A844;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #DCE5DE;
`;

const Section = styled.section`
  padding: 100px 0;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 60px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 40px;
  font-weight: 400;
  letter-spacing: -1px;
`;

const SectionLink = styled(Link)`
  font-size: 16px;
  color: #0D1F12;
  border-bottom: 1px solid #00C853;
  padding-bottom: 4px;
  
  &:hover {
    color: #00C853;
  }
`;

const CoursesList = styled.div`
  display: flex;
  flex-direction: column;
`;

const CourseRow = styled(Link)`
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 32px;
  padding: 40px 0;
  border-bottom: 1px solid #DCE5DE;
  align-items: center;
  transition: all 0.2s ease;
  
  &:hover {
    padding-left: 16px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const CourseIndex = styled.div`
  font-size: 16px;
  color: #00C853;
`;

const CourseTitle = styled.h3`
  font-size: 28px;
  font-weight: 400;
`;

const CourseCategory = styled.div`
  font-size: 14px;
  color: #4B5D51;
`;

const Home = () => {
  const courses = [
    { id: 1, category: 'Разработка', title: 'Современная веб-разработка на React' },
    { id: 2, category: 'Данные', title: 'Python для анализа данных' },
    { id: 3, category: 'Дизайн', title: 'Основы UI/UX дизайна' },
  ];

  return (
    <Container>
      <Wrapper>
        <Hero>
          <HeroTitle>Навыки, которые окупаются.</HeroTitle>
          <HeroSide>
            <HeroText>
              Курсы от практиков из индустрии. Без воды и мотивации. 
              Только хард-скиллы, проекты в портфолио и сертификат.
            </HeroText>
            <PrimaryButton to="/courses">Выбрать курс</PrimaryButton>
          </HeroSide>
        </Hero>
        
        <Divider />
        
        <Section>
          <SectionHeader>
            <SectionTitle>Популярные направления</SectionTitle>
            <SectionLink to="/courses">Все курсы →</SectionLink>
          </SectionHeader>
          <CoursesList>
            {courses.map((course, i) => (
              <CourseRow key={course.id} to={`/course/${course.id}`}>
                <CourseIndex>0{i + 1}</CourseIndex>
                <CourseTitle>{course.title}</CourseTitle>
                <CourseCategory>{course.category}</CourseCategory>
              </CourseRow>
            ))}
          </CoursesList>
        </Section>
      </Wrapper>
    </Container>
  );
};

export default Home;