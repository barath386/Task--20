import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ListWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;
  animation: ${fadeIn} 0.5s ease-out;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.radius.lg};
  color: ${props => props.theme.colors.textMuted};
  border: 2px dashed ${props => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  span { font-size: 3rem; }
`;

export const Card = styled.div`
  background: ${props => props.theme.colors.white};
  padding: 1.8rem;
  border-radius: ${props => props.theme.radius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  border-left: 6px solid ${props => 
    props.status === 'Completed' ? props.theme.colors.success : 
    props.status === 'Confirmed' ? props.theme.colors.secondary : 
    props.theme.colors.warning};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: ${props => props.theme.transitions.default};
  position: relative;
  overflow: hidden;

  &:hover { 
    transform: translateY(-8px);
    box-shadow: ${props => props.theme.shadows.lg};
  }

  h3 { 
    margin: 0; 
    font-size: 1.3rem; 
    color: ${props => props.theme.colors.primary};
    font-weight: 800;
  }
  
  .details {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    p { 
      margin: 0; 
      font-size: 0.9rem; 
      color: ${props => props.theme.colors.textMuted};
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }
`;

export const StatusBadge = styled.span`
  font-size: 0.7rem;
  padding: 0.4rem 1rem;
  border-radius: ${props => props.theme.radius.full};
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
  background: ${props => props.bg};
  color: ${props => props.color};
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
`;

export const ActionGroup = styled.div`
  margin-top: 0.5rem;
  display: flex;
  gap: 0.8rem;
  border-top: 1px solid ${props => props.theme.colors.border};
  padding-top: 1.2rem;

  button {
    flex: 1;
    padding: 0.7rem;
    border: 1px solid transparent;
    border-radius: ${props => props.theme.radius.sm};
    font-size: 0.8rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    
    &.confirm { 
      background: #eff6ff; 
      color: ${props => props.theme.colors.secondary};
      &:hover { background: ${props => props.theme.colors.secondary}; color: white; }
    }
    
    &.done { 
      background: #ecfdf5; 
      color: ${props => props.theme.colors.success};
      &:hover { background: ${props => props.theme.colors.success}; color: white; }
    }
    
    &.delete { 
      background: #fff1f2; 
      color: ${props => props.theme.colors.danger};
      &:hover { background: ${props => props.theme.colors.danger}; color: white; }
    }
  }
`;