import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeOut = keyframes`
  0% {
    opacity: 1;
    visibility: visible;
  }
  90% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    visibility: hidden;
  }
`;

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const PreloaderContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${fadeOut} 0.3s ease-in-out 2s forwards;
`;

const PreloaderContent = styled.div`
  text-align: center;
`;

const Spinner = styled.div`
  width: 48px;
  height: 48px;
  border: 2px solid #222222;
  border-top-color: #ffffff;
  border-radius: 50%;
  margin: 0 auto 24px;
  animation: ${spin} 0.8s linear infinite;
`;

const LogoText = styled.div`
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.5px;
  color: #ffffff;
  margin-bottom: 16px;
  animation: ${pulse} 1.5s ease-in-out infinite;
`;

const ProgressBar = styled.div`
  width: 200px;
  height: 1px;
  background-color: #222222;
  margin: 0 auto;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  width: ${props => props.progress}%;
  height: 100%;
  background-color: #ffffff;
  transition: width 0.05s linear;
`;

const Preloader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    const timer = setTimeout(() => {
      if (onLoaded) {
        onLoaded();
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onLoaded]);

  return (
    <PreloaderContainer>
      <PreloaderContent>
        <Spinner />
        <LogoText>KOROCHKI.EST</LogoText>
        <ProgressBar>
          <ProgressFill progress={progress} />
        </ProgressBar>
      </PreloaderContent>
    </PreloaderContainer>
  );
};

export default Preloader;