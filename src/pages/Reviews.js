import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding-top: 120px;
  background: #F9FBF9;
  color: #0D1F12;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

const Header = styled.div`
  margin-bottom: 80px;
  padding-bottom: 80px;
  border-bottom: 1px solid #DCE5DE;
`;

const Title = styled.h1`
  font-size: clamp(48px, 7vw, 96px);
  font-weight: 400;
  letter-spacing: -4px;
  line-height: 0.95;
  margin-bottom: 24px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #4B5D51;
  max-width: 500px;
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  padding: 60px 0;
  border-bottom: 1px solid #DCE5DE;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatItem = styled.div``;

const StatNumber = styled.div`
  font-size: 48px;
  font-weight: 400;
  color: #00D460;
  line-height: 1;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #4B5D51;
`;

const FiltersSection = styled.div`
  padding: 40px 0;
`;

const CategoryList = styled.div`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
`;

const CategoryLink = styled.button`
  font-size: 16px;
  color: ${props => props.$active ? '#0D1F12' : '#9EAE9E'};
  background: none;
  border: none;
  padding: 0;
  border-bottom: 1px solid ${props => props.$active ? '#00D460' : 'transparent'};
  cursor: pointer;
  
  &:hover {
    color: #0D1F12;
  }
`;

const ReviewsList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ReviewItem = styled.div`
  padding: 60px 0;
  border-bottom: 1px solid #DCE5DE;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 60px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const ReviewMeta = styled.div``;

const ReviewerName = styled.h3`
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 8px;
`;

const CourseName = styled.div`
  font-size: 14px;
  color: #4B5D51;
  margin-bottom: 4px;
`;

const ReviewDate = styled.div`
  font-size: 12px;
  color: #9EAE9E;
  margin-bottom: 16px;
`;

const Rating = styled.div`
  font-size: 16px;
  color: #00D460;
  letter-spacing: 2px;
`;

const ReviewContent = styled.div``;

const ReviewText = styled.p`
  color: #0D1F12;
  font-size: 18px;
  line-height: 1.7;
`;

const CtaSection = styled.div`
  padding: 120px 0;
  text-align: center;
  border-top: 1px solid #DCE5DE;
`;

const CtaTitle = styled.h2`
  font-size: 40px;
  font-weight: 400;
  letter-spacing: -1px;
  margin-bottom: 16px;
`;

const CtaText = styled.p`
  color: #4B5D51;
  font-size: 18px;
  margin-bottom: 32px;
`;

const CtaButton = styled.button`
  padding: 18px 40px;
  background: #0D1F12;
  color: #F9FBF9;
  font-size: 16px;
  font-weight: 500;
  border: none;
  transition: background 0.2s ease;
  cursor: pointer;
  
  &:hover {
    background: #00D460;
  }
`;

const Reviews = () => {
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const categories = ['Все', 'Программирование', 'Дизайн', 'Маркетинг', 'Менеджмент'];

  const reviews = [
    { id: 1, name: 'Анна Козлова', course: 'Full Stack JavaScript', category: 'Программирование', rating: 5, date: '15 декабря 2024', text: 'Курс превзошёл ожидания. За 3 месяца сделала 4 проекта в портфолио и уже прошла собес. Преподаватель разбирает каждую строчку кода, а не просто читает лекции.' },
    { id: 2, name: 'Дмитрий Соколов', course: 'UX/UI Дизайн', category: 'Дизайн', rating: 5, date: '10 декабря 2024', text: 'Лучший курс по дизайну, что я проходил. Программа чёткая, без воды про "насмотренность". Сразу Figma, сразу реальные ТЗ от компаний.' },
    { id: 3, name: 'Мария Иванова', course: 'Цифровой маркетинг', category: 'Маркетинг', rating: 4, date: '5 декабря 2024', text: 'Очень практично. Настроили рекламу для моего проекта прямо на курсе. Хотелось бы больше про аналитику, но базу дали отличную.' },
    { id: 4, name: 'Сергей Петров', course: 'Python для анализа данных', category: 'Программирование', rating: 5, date: '28 ноября 2024', text: 'Автоматизировал отчёты на работе уже во время курса. Pandas и SQL объясняют так, что поймёт даже гуманитарий. Рекомендую.' },
  ];

  const filteredReviews = selectedCategory === 'Все' ? reviews : reviews.filter(r => r.category === selectedCategory);

  const stats = [
    { number: '4.9/5', label: 'Средняя оценка' },
    { number: '2,500+', label: 'Отзывов' },
    { number: '95%', label: 'Рекомендуют' },
    { number: '10,000+', label: 'Выпускников' }
  ];

  const renderStars = (rating) => '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <Container>
      <Wrapper>
        <Header>
          <Title>Отзывы студентов</Title>
          <Subtitle>Честные истории тех, кто уже прошёл курсы и поменял работу</Subtitle>
        </Header>

        <StatsRow>
          {stats.map((stat, i) => (
            <StatItem key={i}>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatItem>
          ))}
        </StatsRow>

        <FiltersSection>
          <CategoryList>
            {categories.map((category) => (
              <CategoryLink
                key={category}
                $active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </CategoryLink>
            ))}
          </CategoryList>
        </FiltersSection>

        <ReviewsList>
          {filteredReviews.map((review) => (
            <ReviewItem key={review.id}>
              <ReviewMeta>
                <ReviewerName>{review.name}</ReviewerName>
                <CourseName>{review.course}</CourseName>
                <ReviewDate>{review.date}</ReviewDate>
                <Rating>{renderStars(review.rating)}</Rating>
              </ReviewMeta>
              <ReviewContent>
                <ReviewText>{review.text}</ReviewText>
              </ReviewContent>
            </ReviewItem>
          ))}
        </ReviewsList>

        <CtaSection>
          <CtaTitle>Поделись своим опытом</CtaTitle>
          <CtaText>Расскажи о своём обучении и помоги другим с выбором</CtaText>
          <CtaButton>Написать отзыв</CtaButton>
        </CtaSection>
      </Wrapper>
    </Container>
  );
};

export default Reviews;