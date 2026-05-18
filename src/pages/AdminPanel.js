import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import {
  getCourseTitleById,
  allCoursesList,
  validateCourseData,
} from '../utils/courseUtils';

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
  margin-bottom: 60px;
`;

const Title = styled.h1`
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 400;
  letter-spacing: -3px;
  line-height: 1;
  margin-bottom: 16px;
`;

const Subtitle = styled.p`
  color: #4B5D51;
  font-size: 16px;
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: #DCE5DE;
  border: 1px solid #DCE5DE;
  margin-bottom: 60px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StatItem = styled.div`
  background: #F9FBF9;
  padding: 32px 24px;
`;

const StatNumber = styled.div`
  font-size: 40px;
  font-weight: 400;
  line-height: 1;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #4B5D51;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Controls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid #DCE5DE;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 0 0 12px 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid #DCE5DE;
  color: #0D1F12;
  font-size: 16px;
  
  &:focus {
    outline: none;
    border-color: #00D460;
  }
  
  &::placeholder {
    color: #9EAE9E;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
`;

const Button = styled.button`
  padding: 12px 20px;
  background: ${props => props.$primary ? '#0D1F12' : 'transparent'};
  color: ${props => props.$primary ? '#F9FBF9' : '#0D1F12'};
  border: 1px solid #0D1F12;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover {
    background: ${props => props.$primary ? '#00D460' : '#F1F5F2'};
    border-color: ${props => props.$primary ? '#00D460' : '#0D1F12'};
  }
  
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const UserList = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserRow = styled.div`
  border-bottom: 1px solid #DCE5DE;
`;

const UserHeader = styled.div`
  padding: 24px 0;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 24px;
  align-items: center;
  cursor: pointer;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

const UserEmail = styled.div`
  font-size: 18px;
  font-weight: 500;
`;

const UserMeta = styled.div`
  font-size: 14px;
  color: #4B5D51;
  
  span {
    color: #0D1F12;
    font-weight: 500;
  }
`;

const ExpandIcon = styled.div`
  font-size: 20px;
  color: #00D460;
  transform: ${props => props.$open ? 'rotate(45deg)' : 'rotate(0)'};
  transition: transform 0.2s ease;
`;

const CoursesTable = styled.div`
  padding: 0 0 24px 0;
  display: ${props => props.$open ? 'block' : 'none'};
`;

const CourseRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  padding: 20px 0 20px 40px;
  border-top: 1px solid #EDF2EE;
  align-items: center;
  
  &:first-child {
    border-top: none;
  }
`;

const CourseInfo = styled.div``;

const CourseTitle = styled.div`
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 4px;
  
  span {
    color: #FF3D00;
    font-size: 12px;
    margin-left: 8px;
  }
`;

const CourseDetails = styled.div`
  font-size: 13px;
  color: #4B5D51;
`;

const DeleteButton = styled.button`
  padding: 8px 16px;
  background: transparent;
  border: 1px solid #DCE5DE;
  color: #4B5D51;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #FF3D00;
    color: #FF3D00;
  }
  
  &:disabled {
    opacity: 0.4;
  }
`;

const EmptyState = styled.div`
  padding: 80px 0;
  text-align: center;
  border-bottom: 1px solid #DCE5DE;
  
  h3 {
    font-size: 24px;
    font-weight: 400;
    margin-bottom: 12px;
  }
  
  p {
    color: #4B5D51;
    margin-bottom: 32px;
  }
`;

const AdminPanel = () => {
  const { currentUser, getAllUsers, deleteUserCourse } = useAuth();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchEmail, setSearchEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedUser, setExpandedUser] = useState(null);
  const [deletingCourse, setDeletingCourse] = useState(null);
  const [stats, setStats] = useState({ totalUsers: 0, totalCourses: 0, activeUsers: 0 });

  const enrichCourses = useCallback((courses) => {
    if (!courses || !Array.isArray(courses)) return [];
    return courses.map(course => {
      if (!course) return null;
      const courseId = String(course.id || 'unknown');
      const courseIdNum = parseInt(courseId);
      const localCourse = allCoursesList.find(c => c.id === courseIdNum);
      return {
        ...course,
        id: courseId,
        title: localCourse?.title || course.title || `Курс ${courseId}`,
        category: localCourse?.category || course.category || 'Без категории',
        isValid: validateCourseData({ id: courseId, title: localCourse?.title || course.title }),
        price: course.price || localCourse?.price || 0,
      };
    }).filter(Boolean);
  }, []);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      const usersData = await getAllUsers();
      const enrichedUsers = usersData.map(user => ({
        ...user,
        purchasedCourses: enrichCourses(user.purchasedCourses),
        totalCourses: user.purchasedCourses?.length || 0,
      }));
      setUsers(enrichedUsers);
      setFilteredUsers(enrichedUsers);
      const totalCourses = enrichedUsers.reduce((sum, u) => sum + u.totalCourses, 0);
      setStats({
        totalUsers: enrichedUsers.length,
        totalCourses,
        activeUsers: enrichedUsers.filter(u => u.totalCourses > 0).length,
      });
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      setLoading(false);
    }
  }, [getAllUsers, enrichCourses]);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  useEffect(() => {
    if (searchEmail.trim() === '') {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(users.filter(u => u.email.toLowerCase().includes(searchEmail.toLowerCase())));
    }
  }, [searchEmail, users]);

  const handleDeleteCourse = async (userId, courseId, courseTitle) => {
    if (!window.confirm(`Удалить курс "${courseTitle}"?`)) return;
    try {
      setDeletingCourse(`${userId}-${courseId}`);
      await deleteUserCourse(userId, courseId);
      await loadUsers();
    } catch (error) {
      console.error('Ошибка удаления:', error);
    } finally {
      setDeletingCourse(null);
    }
  };

  return (
    <Container>
      <Wrapper>
        <Header>
          <Title>Админ панель</Title>
          <Subtitle>Администратор: {currentUser?.email || 'Не авторизован'}</Subtitle>
        </Header>

        <StatsRow>
          <StatItem>
            <StatNumber>{stats.totalUsers}</StatNumber>
            <StatLabel>Всего пользователей</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>{stats.totalCourses}</StatNumber>
            <StatLabel>Курсов куплено</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>{stats.activeUsers}</StatNumber>
            <StatLabel>Активных студентов</StatLabel>
          </StatItem>
        </StatsRow>

        <Controls>
          <SearchInput
            type="text"
            placeholder="Поиск по email..."
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
          />
          <ButtonGroup>
            <Button onClick={loadUsers} disabled={loading}>
              {loading ? 'Загрузка...' : 'Обновить'}
            </Button>
          </ButtonGroup>
        </Controls>

        {filteredUsers.length === 0 ? (
          <EmptyState>
            <h3>Пользователи не найдены</h3>
            <p>Создайте пользователей через страницу регистрации</p>
            <Button $primary onClick={() => window.location.href = '/register'}>
              К регистрации
            </Button>
          </EmptyState>
        ) : (
          <UserList>
            {filteredUsers.map(user => (
              <UserRow key={user.id}>
                <UserHeader onClick={() => setExpandedUser(expandedUser === user.id ? null : user.id)}>
                  <UserEmail>{user.email}</UserEmail>
                  <UserMeta>Имя: <span>{user.displayName || 'Не указано'}</span></UserMeta>
                  <UserMeta>Курсов: <span>{user.totalCourses || 0}</span></UserMeta>
                  <ExpandIcon $open={expandedUser === user.id}>+</ExpandIcon>
                </UserHeader>
                
                <CoursesTable $open={expandedUser === user.id}>
                  {user.totalCourses > 0 ? user.purchasedCourses.map((course, i) => (
                    <CourseRow key={`${course.id}-${i}`}>
                      <CourseInfo>
                        <CourseTitle>
                          {course.title}
                          {!course.isValid && <span>некорректные данные</span>}
                        </CourseTitle>
                        <CourseDetails>
                          ID: {course.id} · Категория: {course.category} · Цена: {course.price?.toLocaleString() || 0} ₽
                        </CourseDetails>
                      </CourseInfo>
                      <DeleteButton
                        onClick={() => handleDeleteCourse(user.id, course.id, course.title)}
                        disabled={deletingCourse === `${user.id}-${course.id}`}
                      >
                        {deletingCourse === `${user.id}-${course.id}` ? 'Удаление...' : 'Удалить'}
                      </DeleteButton>
                    </CourseRow>
                  )) : (
                    <CourseRow>
                      <CourseInfo>
                        <CourseTitle style={{color: '#9EAE9E'}}>Нет купленных курсов</CourseTitle>
                      </CourseInfo>
                    </CourseRow>
                  )}
                </CoursesTable>
              </UserRow>
            ))}
          </UserList>
        )}
      </Wrapper>
    </Container>
  );
};

export default AdminPanel;