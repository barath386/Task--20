import styled, { keyframes } from 'styled-components';

// 🚀 Professional Entrance Animation
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const AnalyticsWrapper = styled.div`
  min-height: 80vh;
  background: ${props => props.theme.colors.gradients?.hero || 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'};
  border-radius: 30px;
  padding: 40px;
  color: white;
  box-shadow: ${props => props.theme.shadows?.lg || '0 25px 50px -12px rgba(0, 0, 0, 0.5)'};
  animation: ${fadeInUp} 0.6s ease-out;

  header {
    margin-bottom: 40px;
    h1 { 
      font-size: 2.8rem; 
      margin: 0; 
      font-weight: 800; 
      letter-spacing: -1px;
    }
    p { 
      opacity: 0.8; 
      font-size: 1.1rem; 
      margin-top: 10px; 
      font-weight: 500;
    }
  }

  @media (max-width: 768px) {
    padding: 20px;
    header h1 { font-size: 2rem; }
  }
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
`;

export const MetricCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 40px 30px;
  border-radius: 24px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${props => props.accentColor || props.theme.colors.secondary};
  }

  &:hover { 
    transform: translateY(-12px);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }

  .icon { 
    font-size: 2.5rem; 
    margin-bottom: 20px;
    display: block;
  }

  h3 { 
    font-size: 4rem; 
    font-weight: 900; 
    margin: 0; 
    line-height: 1;
    color: ${props => props.accentColor || 'white'};
    text-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }

  p { 
    text-transform: uppercase; 
    font-size: 0.85rem; 
    font-weight: 700;
    letter-spacing: 2px; 
    opacity: 0.7; 
    margin-top: 15px; 
  }
`;