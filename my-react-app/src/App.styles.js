import styled, { keyframes } from 'styled-components';

// 🚀 Animation for the Loader (Presentation-la professionalism kaata help pannum)
const pulse = keyframes`
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
`;

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background};
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
  flex: 1; // Content illathappovum footer/bottom correct-ah irukka help pannum

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const Section = styled.section`
  margin-bottom: 3rem;
  animation: fadeIn 0.5s ease-in;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export const SectionHeader = styled.div`
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 16px;

  h2 {
    font-size: 1.4rem;
    color: ${props => props.theme.colors.primary};
    margin: 0;
    font-weight: 800;
    letter-spacing: -0.5px;
    text-transform: capitalize;
  }

  .line {
    flex: 1;
    height: 2px; // Slightly thicker for modern look
    background: linear-gradient(90deg, #cbd5e1 0%, transparent 100%);
    border-radius: 2px;
  }
`;

// 🏥 Loader specific styles for lazy loading fallback
export const LoaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  gap: 1rem;
  animation: ${pulse} 2s infinite ease-in-out;

  h2 {
    font-size: 1.2rem;
    color: ${props => props.theme.colors.secondary};
    letter-spacing: 2px;
  }
`;