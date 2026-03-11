import styled, { keyframes } from 'styled-components';

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const FormCard = styled.div`
  background: ${props => props.theme.colors.surface};
  padding: 2rem;
  border-radius: ${props => props.theme.radius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  margin-bottom: 3rem;
  border: 1px solid ${props => props.theme.colors.border};
  animation: ${slideDown} 0.5s ease-out;
`;

export const StyledForm = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 1.5rem;
  align-items: flex-end;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  label {
    font-size: 0.75rem;
    font-weight: 800;
    color: ${props => props.theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 1px;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  input, select {
    padding: 0.85rem 1rem;
    border: 2px solid ${props => props.theme.colors.border};
    border-radius: ${props => props.theme.radius.md};
    font-size: 0.95rem;
    color: ${props => props.theme.colors.text};
    background: ${props => props.theme.colors.background};
    transition: all 0.3s ease;

    &:focus {
      outline: none;
      border-color: ${props => props.theme.colors.secondary};
      background: white;
      box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
    }

    &:disabled {
      background: #f1f5f9;
      cursor: not-allowed;
      opacity: 0.7;
    }
  }
`;

export const SubmitButton = styled.button`
  background: ${props => props.theme.colors.secondary};
  color: white;
  padding: 0 2.5rem;
  border: none;
  border-radius: ${props => props.theme.radius.md};
  font-weight: 700;
  cursor: pointer;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: ${props => props.theme.transitions.default};
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(99, 102, 241, 0.3);
    filter: brightness(1.1);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
    box-shadow: none;
  }

  span {
    font-size: 1.2rem;
  }
`;