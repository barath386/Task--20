import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom'; // Current path-ah check panna
import { selectDoctor } from '../../features/doctorSlice';
import * as S from './Navbar.styles';

const Navbar = () => {
  // 🧠 REDUX LOGIC: Selector moolama doctor info-va edukirom
  const doctor = useSelector(selectDoctor);
  const location = useLocation();

  return (
    <S.NavContainer>
      {/* 🚀 Logo with Link to Home */}
      <S.Logo to="/">
        <span>🏥</span> HealthSync
      </S.Logo>

      {/* 🧭 NAVIGATION LINKS: Multi-page navigation handle panrathuku */}
      <S.NavLinks>
        <S.NavLink to="/" $active={location.pathname === '/'}>
          Dashboard
        </S.NavLink>
        <S.NavLink to="/analytics" $active={location.pathname === '/analytics'}>
          Analytics
        </S.NavLink>
      </S.NavLinks>

      <S.NavActions>
        {/* 🟢 SYSTEM STATUS: Doctor online/offline indicator */}
        <div className="status-indicator">
          <div className={`dot ${doctor.isOnline ? 'online' : 'offline'}`}></div>
          <small>{doctor.isOnline ? 'Live System' : 'System Offline'}</small>
        </div>

        {/* 👤 PROFILE SNIPPET: Dynamic Redux data injection */}
        <S.UserProfileSnippet>
          <div className="user-text">
            <h4>{doctor.name}</h4>
            <small>{doctor.specialty} • {doctor.hospital}</small>
          </div>
          <img src={doctor.avatar} alt={doctor.name} />
        </S.UserProfileSnippet>
      </S.NavActions>
    </S.NavContainer>
  );
};

export default Navbar;