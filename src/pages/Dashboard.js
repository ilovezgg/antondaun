import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Container = styled.div`
  padding-top: 100px;
  padding-bottom: 80px;
  max-width: 1280px;
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
`;

const Header = styled.div`
  margin-bottom: 64px;
  padding-bottom: 32px;
  border-bottom: 1px solid #111111;
`;

const WelcomeTitle = styled.h1`
  font-size: 40px;
  font-weight: 500;
  letter-spacing: -1px;
  margin-bottom: 12px;
`;

const WelcomeSubtitle = styled.p`
  color: #888888;
  font-size: 16px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 32px;
  letter-spacing: -0.5px;
`;

const CoursesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
`;

const CourseCard = styled.div`
  background-color: #0a0a0a;
  border: 1px solid #111111;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #333333;
    transform: translateY(-4px);
  }
`;

const CourseContent = styled.div`
  padding: 32px;
`;

const CourseTitle = styled.h3`
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 12px;
  letter-spacing: -0.5px;
`;

const CourseDescription = styled.p`
  color: #888888;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 24px;
`;

const ProgressContainer = styled.div`
  margin-bottom: 24px;
`;

const ProgressBar = styled.div`
  height: 2px;
  background-color: #222222;
  margin-bottom: 8px;
`;

const ProgressFill = styled.div`
  width: ${props => props.progress}%;
  height: 100%;
  background-color: #ffffff;
`;

const ProgressText = styled.div`
  font-size: 12px;
  color: #888888;
  text-align: right;
`;

const ContinueButton = styled(Link)`
  display: block;
  width: 100%;
  padding: 14px;
  text-align: center;
  background-color: transparent;
  border: 1px solid #333333;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ffffff;
    background-color: #ffffff;
    color: #000000;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 32px;
  background-color: #0a0a0a;
  border: 1px solid #111111;
  
  h3 {
    font-size: 24px;
    font-weight: 500;
    margin-bottom: 16px;
  }
  
  p {
    color: #888888;
    margin-bottom: 32px;
  }
`;

const BrowseButton = styled(Link)`
  display: inline-block;
  padding: 14px 32px;
  background-color: #ffffff;
  color: #000000;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #cccccc;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
`;

const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 2px solid #222222;
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const Dashboard = () => {
  const { currentUser, userData, getPurchasedCourses } = useAuth();
  const [purchasedCourses, setPurchasedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        if (currentUser) {
          const courses = await getPurchasedCourses();
          setPurchasedCourses(Array.isArray(courses) ? courses : []);
        }
      } catch (err) {
        console.error('Error fetching courses:', err);
        setError('Failed to load your courses');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [currentUser, getPurchasedCourses]);

  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
      </LoadingContainer>
    );
  }

  const displayName = userData?.displayName || currentUser?.email?.split('@')[0] || 'Student';

  return (
    <Container>
      <Header>
        <WelcomeTitle>Добро пожаловать, {displayName}</WelcomeTitle>
        <WelcomeSubtitle>Продолжите свое обучение, там где вы остановились</WelcomeSubtitle>
      </Header>

      <SectionTitle>Мои курсы</SectionTitle>

      {error && (
        <div style={{ color: '#888888', textAlign: 'center', padding: '32px' }}>
          {error}
        </div>
      )}

      {purchasedCourses && purchasedCourses.length > 0 ? (
        <CoursesGrid>
          {purchasedCourses.map((course) => (
            <CourseCard key={course.id}>
              <CourseContent>
                <CourseTitle>{course.title}</CourseTitle>
                <CourseDescription>{course.description}</CourseDescription>
                <ProgressContainer>
                  <ProgressBar>
                    <ProgressFill progress={course.progress || 0} />
                  </ProgressBar>
                  <ProgressText>{course.progress || 0}% complete</ProgressText>
                </ProgressContainer>
                <ContinueButton to={`/course/${course.id}`}>
                  {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
                </ContinueButton>
              </CourseContent>
            </CourseCard>
          ))}
        </CoursesGrid>
      ) : (
        <EmptyState>
          <h3>Пока нет курсов</h3>
          <p>Начните свой путь там, где вам интересно</p>
          <BrowseButton to="/courses">Посмотреть курсы</BrowseButton>
        </EmptyState>
      )}
    </Container>
  );
};

export default Dashboard;