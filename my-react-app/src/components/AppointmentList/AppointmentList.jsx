import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateStatus, deleteAppointment } from '../../features/appointmentsSlice';
import { decryptData } from '../../utils/cryptoUtils'; // 🔓 Decryption import
import * as S from './AppointmentList.styles';

const AppointmentList = () => {
  // 🧠 REDUX LOGIC: Store-la irunthu appointments list-ah edukirom
  const appointments = useSelector((state) => state.appointments.list);
  const dispatch = useDispatch();

  if (appointments.length === 0) {
    return (
      <S.EmptyState>
        <span>📁</span>
        <p>No appointments found. Start by booking one above!</p>
      </S.EmptyState>
    );
  }

  return (
    <S.ListWrapper className="fade-in">
      {appointments.map((appt) => {
        // 🛡️ SECURITY LAYER: 
        // Encrypted patient name-ah readable format-ku decrypt panroam.
        const decodedName = decryptData(appt.patientName);

        return (
          <S.Card key={appt.id} status={appt.status}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {/* 🟢 Ippo decrypted real name display aagum */}
              <h3>{decodedName}</h3>
              
              <S.StatusBadge 
                bg={appt.status === 'Completed' ? '#dcfce7' : appt.status === 'Confirmed' ? '#dbeafe' : '#fef9c3'}
                color={appt.status === 'Completed' ? '#166534' : appt.status === 'Confirmed' ? '#1e40af' : '#854d0e'}
              >
                {appt.status}
              </S.StatusBadge>
            </div>
            
            <div className="details">
              <p>👨‍⚕️ <strong>{appt.doctorName}</strong></p>
              <p>📅 {new Date(appt.date).toLocaleDateString()}</p>
              <p>⏰ {new Date(appt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>

            <S.ActionGroup>
              {appt.status === 'Pending' && (
                <button className="confirm" onClick={() => dispatch(updateStatus({ id: appt.id, status: 'Confirmed' }))}>
                  Confirm
                </button>
              )}
              
              {appt.status !== 'Completed' && (
                <button className="done" onClick={() => dispatch(updateStatus({ id: appt.id, status: 'Completed' }))}>
                  Mark Done
                </button>
              )}

              <button className="delete" onClick={() => dispatch(deleteAppointment(appt.id))}>
                Cancel
              </button>
            </S.ActionGroup>
          </S.Card>
        );
      })}
    </S.ListWrapper>
  );
};

export default AppointmentList;