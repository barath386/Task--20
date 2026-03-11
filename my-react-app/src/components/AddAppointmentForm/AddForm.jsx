import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAppointment } from '../../features/appointmentsSlice';
import { selectDoctor } from '../../features/doctorSlice';
import * as S from './AddForm.styles';

const AddForm = () => {
  // 🧠 LOCAL STATE: React moolama input values-ah track panroam (Controlled Component)
  const [patientName, setPatientName] = useState('');
  const [date, setDate] = useState('');
  
  const doctor = useSelector(selectDoctor);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🕵️ Validation: State-la irukura values-ah use panroam
    if (patientName.trim() && date) {
      
      // 🚀 REDUX POWER: State values-ah dispatch panroam. 
      // AES Encryption slice-la automatic-ah nadakkum.
      dispatch(addAppointment(patientName, date, doctor.name));

      // 🧹 RESET: State-ah clear pannuna input boxes automatic-ah empty aayidum
      setPatientName('');
      setDate('');
    }
  };

  return (
    <S.FormCard className="fade-in">
      <S.StyledForm onSubmit={handleSubmit}>
        <S.FormGroup>
          <label>👤 Patient Name</label>
          <input 
            type="text" 
            placeholder="Enter full name"
            // 🔗 Binding: State value matrum setter function-ah link panroam
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
          />
        </S.FormGroup>

        <S.FormGroup>
          <label>📅 Date & Time</label>
          <input 
            type="datetime-local" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </S.FormGroup>

        <S.FormGroup>
          <label>👨‍⚕️ Assigned Doctor</label>
          <input type="text" value={doctor.name} disabled />
        </S.FormGroup>

        {/* 🛡️ Conditional Logic: Input illana button click panna mudiyaathu */}
        <S.SubmitButton type="submit" disabled={!patientName || !date}>
          <span>➕</span> Book Now
        </S.SubmitButton>
      </S.StyledForm>
    </S.FormCard>
  );
};

export default AddForm;