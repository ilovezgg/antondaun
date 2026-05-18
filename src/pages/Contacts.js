import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 120px 0 0;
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
  margin-bottom: 80px;
  max-width: 720px;
`;

const Title = styled.h1`
  font-size: clamp(48px, 7vw, 88px);
  font-weight: 400;
  letter-spacing: -3px;
  line-height: 1;
  margin-bottom: 24px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #4B5D51;
  line-height: 1.6;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  padding-bottom: 120px;
  border-bottom: 1px solid #DCE5DE;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 60px;
  }
`;

const ContactsBlock = styled.div``;

const BlockTitle = styled.h2`
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #00C853;
  margin-bottom: 32px;
  font-weight: 600;
`;

const ContactRow = styled.div`
  padding: 24px 0;
  border-bottom: 1px solid #DCE5DE;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ContactLabel = styled.div`
  font-size: 14px;
  color: #4B5D51;
  margin-bottom: 6px;
`;

const ContactValue = styled.div`
  font-size: 18px;
  font-weight: 500;
  
  a {
    color: #0D1F12;
    border-bottom: 1px solid transparent;
    transition: border 0.2s ease;
    
    &:hover {
      border-color: #00C853;
    }
  }
`;

const Form = styled.form`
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
  transition: border 0.2s ease;
  border-radius: 0;

  &:focus {
    outline: none;
    border-color: #00C853;
  }

  &::placeholder {
    color: #9EAE9E;
  }
`;

const TextArea = styled.textarea`
  padding: 0 0 16px 0;
  background: transparent;
  border: none;
  border-bottom: 1px solid #DCE5DE;
  color: #0D1F12;
  font-size: 18px;
  min-height: 100px;
  resize: none;
  font-family: inherit;
  transition: border 0.2s ease;
  border-radius: 0;

  &:focus {
    outline: none;
    border-color: #00C853;
  }

  &::placeholder {
    color: #9EAE9E;
  }
`;

const SubmitButton = styled.button`
  padding: 18px 0;
  background: #00C853;
  color: #F9FBF9;
  font-size: 16px;
  font-weight: 600;
  border: none;
  transition: background 0.2s ease;
  width: 100%;
  margin-top: 16px;

  &:hover {
    background: #00A844;
  }

  &:disabled {
    background: #DCE5DE;
    cursor: not-allowed;
  }
`;

const SuccessMessage = styled.div`
  color: #00C853;
  font-size: 16px;
  padding-top: 16px;
`;

const FaqSection = styled.section`
  padding: 120px 0;
`;

const FaqList = styled.div`
  max-width: 720px;
`;

const FaqItem = styled.details`
  padding: 32px 0;
  border-bottom: 1px solid #DCE5DE;
  
  summary {
    font-size: 20px;
    font-weight: 500;
    cursor: pointer;
    list-style: none;
    display: flex;
    justify-content: space-between;
    
    &::after {
      content: '+';
      color: #00C853;
      font-size: 24px;
    }
  }
  
  &[open] summary::after {
    content: '−';
  }
`;

const FaqAnswer = styled.p`
  color: #4B5D51;
  font-size: 16px;
  line-height: 1.6;
  padding-top: 16px;
`;

const Contacts = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contacts = [
    { label: 'Телефон', value: '+7 (123) 555-55-55' },
    { label: 'Почта', value: 'info@korochki.est' },
    { label: 'Адрес', value: 'Великий Новгород, Россия' },
    { label: 'Время работы', value: 'Пн-Пт: 9:00 - 18:00' }
  ];

  const faqs = [
    { question: 'Как записаться на курс?', answer: 'Выберите курс и нажмите «Записаться». Потребуется создать аккаунт, если у вас его нет.' },
    { question: 'Какие документы я получу?', answer: 'После успешного завершения курса вы получите сертификат, который сможете добавить в свой профиль.' },
    { question: 'Есть ли рассрочка?', answer: 'Да, для большинства курсов доступна рассрочка. Свяжитесь с поддержкой для деталей.' },
    { question: 'Какая политика возврата?', answer: 'Мы предлагаем 14-дневную гарантию возврата денег, если курс вам не подошёл.' }
  ];

  return (
    <Container>
      <Wrapper>
        <Header>
          <Title>Связаться с нами</Title>
          <Subtitle>Есть вопрос по курсам или платформе? Напишите. Отвечаем в течение рабочего дня.</Subtitle>
        </Header>

        <MainGrid>
          <ContactsBlock>
            <BlockTitle>Контакты</BlockTitle>
            {contacts.map((contact, i) => (
              <ContactRow key={i}>
                <ContactLabel>{contact.label}</ContactLabel>
                <ContactValue>
                  {contact.label === 'Почта' ? <a href={`mailto:${contact.value}`}>{contact.value}</a> : contact.value}
                </ContactValue>
              </ContactRow>
            ))}
          </ContactsBlock>

          <div>
            <BlockTitle>Написать сообщение</BlockTitle>
            <Form onSubmit={handleSubmit}>
              <Input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Ваше имя" required />
              <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
              <TextArea name="message" value={formData.message} onChange={handleChange} placeholder="Ваш вопрос..." required />
              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Отправка...' : 'Отправить'}
              </SubmitButton>
              {isSubmitted && <SuccessMessage>Спасибо! Мы скоро ответим.</SuccessMessage>}
            </Form>
          </div>
        </MainGrid>

        <FaqSection>
          <BlockTitle>Частые вопросы</BlockTitle>
          <FaqList>
            {faqs.map((faq, i) => (
              <FaqItem key={i}>
                <summary>{faq.question}</summary>
                <FaqAnswer>{faq.answer}</FaqAnswer>
              </FaqItem>
            ))}
          </FaqList>
        </FaqSection>
      </Wrapper>
    </Container>
  );
};

export default Contacts;