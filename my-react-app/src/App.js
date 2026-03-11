import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import * as S from './App.styles';

// 🚀 PROFESSIONAL LAZY LOADING: 
// Initial bundle size-ah kammi panna components-ah dynamic-ah import panroam.
const Navbar = lazy(() => import('./components/Navbar/Navbar'));
const Overview = lazy(() => import('./components/DoctorOverview/Overview'));
const AddForm = lazy(() => import('./components/AddAppointmentForm/AddForm'));
const AppointmentList = lazy(() => import('./components/AppointmentList/AppointmentList'));
const AnalyticsPage = lazy(() => import('./pages/Analytics/AnalyticsPage')); 

// Professional Skeleton / Page Loader
const PageLoader = () => (
  <div style={{ padding: '100px', textAlign: 'center', color: '#6366f1' }}>
    <h2 style={{ letterSpacing: '2px', fontWeight: '800' }}>🏥 SYNCING HEALTHSYNC...</h2>
    <p style={{ opacity: 0.6 }}>Loading secure medical modules</p>
  </div>
);

function App() {
  return (
    <Router>
      <S.AppContainer>
        {/* Suspense wrap panrathu must, illana dynamic import late aana app crash aagum */}
        <Suspense fallback={<PageLoader />}>
          <Navbar />
          
          <S.MainContent>
            <Routes>
              {/* 🏠 MAIN DASHBOARD ROUTE */}
              <Route path="/" element={
                <>
                  <Overview />
                  
                  <S.Section>
                    <S.SectionHeader>
                      <h2>New Appointment</h2>
                      <div className="line"></div>
                    </S.SectionHeader>
                    <AddForm />
                  </S.Section>

                  <S.Section>
                    <S.SectionHeader>
                      <h2>Patient Schedule</h2>
                      <div className="line"></div>
                    </S.SectionHeader>
                    <AppointmentList />
                  </S.Section>
                </>
              } />

              {/* 📊 ADDITIONAL ANALYTICS PAGE ROUTE */}
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Routes>
          </S.MainContent>
        </Suspense>
      </S.AppContainer>
    </Router>
  );
}

export default App;