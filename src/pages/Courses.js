import React, { useState, useMemo, useEffect } from 'react';
import styled from 'styled-components';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { LoadMoreLoader } from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  padding-top: 120px;
  background: #F9FBF9;
  color: #0D1F12;
  min-height: 100vh;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

const Header = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: end;
  margin-bottom: 80px;
  padding-bottom: 80px;
  border-bottom: 1px solid #DCE5DE;
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const Title = styled.h1`
  font-size: clamp(48px, 7vw, 96px);
  font-weight: 400;
  letter-spacing: -4px;
  line-height: 0.95;
`;

const HeaderSide = styled.div``;

const Description = styled.p`
  font-size: 18px;
  color: #4B5D51;
  line-height: 1.6;
  margin-bottom: 32px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0 0 16px 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid #DCE5DE;
  color: #0D1F12;
  font-size: 18px;
  border-radius: 0;
  
  &:focus {
    outline: none;
    border-color: #00D460;
  }
  
  &::placeholder {
    color: #9EAE9E;
  }
`;

const FiltersBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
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
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover {
    color: #0D1F12;
  }
`;

const ResultsCount = styled.div`
  font-size: 14px;
  color: #4B5D51;
`;

const CoursesList = styled.div`
  display: flex;
  flex-direction: column;
`;

const CourseRow = styled.div`
  display: grid;
  grid-template-columns: 80px 1.5fr 1fr 140px 160px;
  gap: 40px;
  padding: 48px 0;
  border-bottom: 1px solid #DCE5DE;
  align-items: center;
  transition: all 0.2s ease;
  
  &:hover {
    background: #F1F5F2;
    margin: 0 -24px;
    padding-left: 24px;
    padding-right: 24px;
  }
  
  @media (max-width: 1024px) {
    grid-template-columns: 60px 1fr 120px;
    gap: 24px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 32px 0;
  }
`;

const CourseIndex = styled.div`
  font-size: 16px;
  color: #00D460;
  font-weight: 500;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const CourseMain = styled.div``;

const CourseCategory = styled.div`
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #4B5D51;
  margin-bottom: 8px;
`;

const CourseTitle = styled.h3`
  font-size: 24px;
  font-weight: 500;
  line-height: 1.3;
`;

const CourseMeta = styled.div`
  font-size: 14px;
  color: #4B5D51;
  
  @media (max-width: 1024px) {
    display: none;
  }
`;

const CoursePrice = styled.div`
  text-align: right;
  
  @media (max-width: 768px) {
    text-align: left;
  }
`;

const CurrentPrice = styled.div`
  font-size: 24px;
  font-weight: 500;
`;

const OriginalPrice = styled.div`
  font-size: 14px;
  color: #9EAE9E;
  text-decoration: line-through;
`;

const EnrollButton = styled.button`
  padding: 14px 0;
  background: transparent;
  color: #0D1F12;
  font-size: 16px;
  font-weight: 500;
  border: 1px solid #0D1F12;
  transition: all 0.2s ease;
  cursor: pointer;
  width: 100%;
  
  &:hover {
    background: #0D1F12;
    color: #F9FBF9;
  }
`;

const NoResults = styled.div`
  padding: 120px 0;
  text-align: center;
  
  h3 {
    font-size: 24px;
    font-weight: 500;
    margin-bottom: 16px;
  }
  
  p {
    color: #4B5D51;
  }
`;

// Модалка оставляем почти ту же, но в зелёном
const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(13, 31, 18, 0.8);
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 24px;
`;

const ModalContainer = styled.div`
  background: #F9FBF9;
  border: 1px solid #DCE5DE;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
`;

const ModalClose = styled.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: none;
  border: none;
  color: #4B5D51;
  font-size: 24px;
  cursor: pointer;
  z-index: 10;
  
  &:hover {
    color: #0D1F12;
  }
`;

const ModalBody = styled.div`
  padding: 48px;
`;

const ModalTitle = styled.h2`
  font-size: 32px;
  font-weight: 500;
  margin-bottom: 40px;
`;

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Input = styled.input`
  padding: 0 0 16px 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid #DCE5DE;
  color: #0D1F12;
  font-size: 18px;
  
  &:focus {
    outline: none;
    border-color: #00D460;
  }
  
  &::placeholder {
    color: #9EAE9E;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 18px;
  background: #00D460;
  color: #F9FBF9;
  font-size: 16px;
  font-weight: 600;
  border: none;
  transition: background 0.2s ease;
  cursor: pointer;
  margin-top: 16px;
  
  &:hover {
    background: #00B552;
  }
  
  &:disabled {
    background: #DCE5DE;
    cursor: not-allowed;
  }
`;

const allCourses = [
  { id: 1, title: 'Современная веб-разработка на React', category: 'Программирование', description: 'React, Redux и современные инструменты.', duration: '3 месяца', students: 1250, price: 29900, originalPrice: 39900 },
  { id: 2, title: 'Python для анализа данных', category: 'Программирование', description: 'Pandas, NumPy, Matplotlib.', duration: '4 месяца', students: 2100, price: 31900, originalPrice: 41900 },
  { id: 3, title: 'iOS разработка на Swift', category: 'Программирование', description: 'Создание iOS приложений с нуля.', duration: '4 месяца', students: 630, price: 38900, originalPrice: 48900 },
  { id: 4, title: 'Full Stack JavaScript', category: 'Программирование', description: 'От основ до full-stack приложений.', duration: '5 месяцев', students: 1800, price: 34900, originalPrice: 44900 },
  { id: 9, title: 'UX/UI Дизайн', category: 'Дизайн', description: 'Создание интуитивных интерфейсов.', duration: '4 месяца', students: 890, price: 34900, originalPrice: 44900 },
  { id: 11, title: 'Цифровой маркетинг', category: 'Маркетинг', description: 'SMM, SEO, аналитика.', duration: '2 месяца', students: 1560, price: 25900, originalPrice: 35900 },
];

const PaymentModal = ({ isOpen, onClose, course }) => {
  const { currentUser, purchaseCourse } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  const handlePayment = async () => {
    setIsProcessing(true);
    await purchaseCourse(course.id.toString(), course);
    setIsProcessing(false);
    onClose();
  };

  if (!isOpen || !course) return null;

  return (
    <ModalOverlay $isOpen={isOpen} onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalClose onClick={onClose}>×</ModalClose>
        <ModalBody>
          <ModalTitle>Запись на курс</ModalTitle>
          <Form>
            <Input type="text" placeholder="Иван Иванов" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <Input type="tel" placeholder="+7 (___) ___-__-__" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
            <SubmitButton onClick={handlePayment} disabled={isProcessing}>
              {isProcessing ? 'Обработка...' : `Оплатить ${course.price.toLocaleString()} ₽`}
            </SubmitButton>
          </Form>
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
};

const Courses = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const categories = ['Все', 'Программирование', 'Дизайн', 'Маркетинг'];

  const filteredCourses = useMemo(() => {
    return allCourses.filter(course => {
      const matchesCategory = selectedCategory === 'Все' || course.category === selectedCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const { visibleItems: visibleCourses, loadMoreRef, loading, hasMore } = useInfiniteScroll(filteredCourses, 6);

  const handleEnrollClick = (course) => {
    if (!currentUser) {
      navigate('/register');
      return;
    }
    setSelectedCourse(course);
    setIsPaymentModalOpen(true);
  };

  return (
    <Container>
      <Wrapper>
        <Header>
          <Title>Курсы</Title>
          <HeaderSide>
            <Description>Выбирайте направление и учитесь у практиков. Никаких бесконечных лекций — только навыки для работы.</Description>
            <SearchInput
              type="text"
              placeholder="Поиск по названию..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </HeaderSide>
        </Header>

        <FiltersBar>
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
          <ResultsCount>Найдено: {filteredCourses.length}</ResultsCount>
        </FiltersBar>

        {filteredCourses.length === 0 ? (
          <NoResults>
            <h3>Курсы не найдены</h3>
            <p>Попробуйте изменить фильтры</p>
          </NoResults>
        ) : (
          <>
            <CoursesList>
              {visibleCourses.map((course, index) => (
                <CourseRow key={course.id}>
                  <CourseIndex>{String(index + 1).padStart(2, '0')}</CourseIndex>
                  <CourseMain>
                    <CourseCategory>{course.category}</CourseCategory>
                    <CourseTitle>{course.title}</CourseTitle>
                  </CourseMain>
                  <CourseMeta>{course.duration} · {course.students} студентов</CourseMeta>
                  <CoursePrice>
                    <CurrentPrice>{course.price.toLocaleString()} ₽</CurrentPrice>
                    {course.originalPrice > course.price && (
                      <OriginalPrice>{course.originalPrice.toLocaleString()} ₽</OriginalPrice>
                    )}
                  </CoursePrice>
                  <EnrollButton onClick={() => handleEnrollClick(course)}>
                    Записаться
                  </EnrollButton>
                </CourseRow>
              ))}
            </CoursesList>
            {loading && <LoadMoreLoader />}
            {hasMore && !loading && <div ref={loadMoreRef} style={{ height: '1px' }} />}
          </>
        )}
      </Wrapper>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        course={selectedCourse}
      />
    </Container>
  );
};

export default Courses;