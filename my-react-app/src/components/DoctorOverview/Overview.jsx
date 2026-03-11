import React from 'react';
import { useSelector } from 'react-redux';
// Selectors use panrathu thaan "Clean Code" standard
import { selectDashboardStats } from '../../features/appointmentsSlice';
import { selectDoctor, selectDoctorPerformance } from '../../features/doctorSlice';
import * as S from './Overview.styles';

const Overview = () => {
  // 🧠 DERIVED STATE LOGIC: 
  // Redux store-la irunthu direct data edukkama, memoized selectors use panroam.
  // Ithu unnecessary re-renders-ah thadukkum.
  const { total, pending, completed } = useSelector(selectDashboardStats);
  const doctor = useSelector(selectDoctor);
  const { displayRating, lastSeen } = useSelector(selectDoctorPerformance);

  return (
    <S.OverviewWrapper className="fade-in">
      {/* Profile Section: Dynamic visual feedback */}
      <S.ProfileSection>
        <S.AvatarWrapper isOnline={doctor.isOnline}>
          <img src={doctor.avatar} alt={doctor.name} />
          <span className="online-indicator" />
        </S.AvatarWrapper>
        
        <div className="info">
          <h2>Welcome, {doctor.name}</h2>
          <p>{doctor.specialty} • {doctor.hospital}</p>
          <small style={{ opacity: 0.6 }}>
            {doctor.isOnline ? '🟢 Currently Active' : `⚪ Last active: ${lastSeen}`}
          </small>
        </div>

        {/* Professional Rating Badge (Extra Logic) */}
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <h4 style={{ margin: 0, color: '#f59e0b' }}>{displayRating}</h4>
          <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.5 }}>PATIENT RATING</p>
        </div>
      </S.ProfileSection>

      {/* Stats Section: Memoized Dashboard Counters */}
      <S.StatsSection>
        <S.StatItem>
          <h3>{total}</h3>
          <p>TOTAL VISITS</p>
        </S.StatItem>
        
        <S.StatItem statusColor="#f59e0b">
          <h3>{pending}</h3>
          <p>PENDING CASES</p>
        </S.StatItem>

        <S.StatItem statusColor="#10b981">
          <h3>{completed}</h3>
          <p>COMPLETED</p>
        </S.StatItem>
      </S.StatsSection>
    </S.OverviewWrapper>
  );
};

export default Overview;