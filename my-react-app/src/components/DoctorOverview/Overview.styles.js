import styled, { keyframes } from 'styled-components';

// 🚀 Professional entrance animation
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const OverviewWrapper = styled.div`
  background: ${props => props.theme.colors.gradients.main || 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'};
  padding: 2.5rem;
  border-radius: 2rem;
  color: white;
  box-shadow: ${props => props.theme.shadows.lg};
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.6s ease-out;
  position: relative;
  overflow: hidden;

  // Glassmorphism effect overlay
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
    pointer-events: none;
  }
`;

export const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2.5rem;
  position: relative;
  z-index: 1;

  .info {
    h2 {
      font-size: 2rem;
      margin: 0;
      font-weight: 800;
      letter-spacing: -0.5px;
    }

    p {
      font-size: 1.1rem;
      opacity: 0.7;
      margin-top: 0.4rem;
      font-weight: 500;
    }
  }

  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
  }
`;

export const AvatarWrapper = styled.div`
  position: relative;
  width: 90px;
  height: 90px;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 4px solid rgba(255, 255, 255, 0.2);
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
    border-color: ${props => props.theme.colors.secondary};
  }

  .online-indicator {
    position: absolute;
    bottom: 4px;
    right: 4px;
    width: 18px;
    height: 18px;
    background-color: ${props => props.isOnline ? props.theme.colors.success : props.theme.colors.textMuted};
    border: 3px solid #1e293b;
    border-radius: 50%;
    box-shadow: 0 0 10px ${props => props.isOnline ? 'rgba(16, 185, 129, 0.5)' : 'transparent'};
  }
`;

export const StatsSection = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 4rem;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 2rem;
  position: relative;
  z-index: 1;

  @media (max-width: 600px) {
    justify-content: space-around;
    gap: 1rem;
  }
`;

export const StatItem = styled.div`
  text-align: center;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    font-size: 2.5rem;
    margin: 0;
    color: ${props => props.statusColor || '#fff'};
    font-weight: 900;
    line-height: 1;
  }

  p {
    font-size: 0.8rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    opacity: 0.5;
    margin-top: 0.6rem;
    font-weight: 700;
  }
`;