import styled from 'styled-components';
import { Link } from 'react-router-dom'; // Routing support-kaga

export const NavContainer = styled.nav`
  background: ${props => props.theme.colors.white};
  height: 72px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  box-shadow: ${props => props.theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.5rem;
  font-weight: 800;
  color: ${props => props.theme.colors.primary};
  text-decoration: none;
  cursor: pointer;

  span {
    background: ${props => props.theme.colors.secondary};
    color: white;
    padding: 6px 12px;
    border-radius: 10px;
    font-size: 1.3rem;
    box-shadow: 0 4px 10px rgba(99, 102, 241, 0.3);
  }
`;

// 🚀 NEW: Navigation Links Wrapper
export const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  margin-left: 3rem;
  flex: 1;

  @media (max-width: 768px) {
    display: none; // Mobile-la hide panniduvom
  }
`;

// 🚀 NEW: Link styling with Active State Logic
export const NavLink = styled(Link)`
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${props => props.active ? props.theme.colors.secondary : props.theme.colors.textMuted};
  position: relative;
  transition: ${props => props.theme.transitions.default};

  &:hover {
    color: ${props => props.theme.colors.secondary};
  }

  /* Active Indicator (Bottom Line) */
  &::after {
    content: '';
    position: absolute;
    bottom: -25px;
    left: 0;
    width: ${props => props.active ? '100%' : '0'};
    height: 3px;
    background: ${props => props.theme.colors.secondary};
    border-radius: 10px 10px 0 0;
    transition: width 0.3s ease;
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

export const UserProfileSnippet = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 16px;
  border-radius: ${props => props.theme.radius.full};
  background: #f8fafc;
  border: 1px solid ${props => props.theme.colors.border};
  transition: ${props => props.theme.transitions.default};

  &:hover {
    background: #f1f5f9;
    border-color: ${props => props.theme.colors.secondary};
  }

  .user-text {
    text-align: right;
    h4 { margin: 0; font-size: 0.85rem; color: ${props => props.theme.colors.primary}; }
    small { 
      color: ${props => props.theme.colors.textMuted}; 
      font-size: 0.7rem; 
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  }

  img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 2px solid ${props => props.theme.colors.white};
    box-shadow: 0 0 0 2px ${props => props.theme.colors.secondary};
    object-fit: cover;
  }
`;