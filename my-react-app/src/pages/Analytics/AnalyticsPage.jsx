import React from 'react';
import { useSelector } from 'react-redux';
import { selectDashboardStats } from '../../features/appointmentsSlice';
import * as S from './AnalyticsPage.styles'; // Import panroam vro

const AnalyticsPage = () => {
  const { total, pending, completed } = useSelector(selectDashboardStats);

  return (
    <S.AnalyticsWrapper>
      <header>
        <h1>System Insights</h1>
        <p>Advanced healthcare data visualization with AES-256 logic.</p>
      </header>

      <S.MetricsGrid>
        <S.MetricCard accentColor="#6366f1">
          <span className="icon">📊</span>
          <h3>{total}</h3>
          <p>Total Consultations</p>
        </S.MetricCard>

        <S.MetricCard accentColor="#f59e0b">
          <span className="icon">⏳</span>
          <h3>{pending}</h3>
          <p>Active Queue</p>
        </S.MetricCard>

        <S.MetricCard accentColor="#10b981">
          <span className="icon">✅</span>
          <h3>{completed}</h3>
          <p>Cases Resolved</p>
        </S.MetricCard>
      </S.MetricsGrid>
    </S.AnalyticsWrapper>
  );
};

export default AnalyticsPage;