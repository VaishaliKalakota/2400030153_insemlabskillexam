import React, { useState } from 'react';
import './AttendanceTracker.css'; 

const initialStudents = [
  { id: 1, name: 'VAISHALI', isPresent: false },
  { id: 2, name: 'SNEHA', isPresent: false },
  { id: 3, name: 'BUSHAR', isPresent: false },
  { id: 4, name: 'MEGHANA', isPresent: false },
  { id: 5, name: 'LALITHA', isPresent: false },
];

const AttendanceTracker = () => {
  
  const [students, setStudents] = useState(initialStudents);

  
  const handleAttendanceChange = (studentId) => {
    
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId
          ? { ...student, isPresent: !student.isPresent } 
          : student 
      )
    );
  };

  
  const presentCount = students.filter(student => student.isPresent).length;

  return (
    <div className="attendance-tracker">
      <h1>Attendance Tracker</h1>

      {/* Display the total count dynamically */}
      <div className="count-display">
        Total Students Present: <strong>{presentCount}</strong> / {students.length}
      </div>
      
      <ul className="student-list">
        {students.map(student => (
          <li key={student.id} className="student-item">
            <label className="checkbox-container">
              {/* Checkbox to mark attendance */}
              <input
                type="checkbox"
                checked={student.isPresent}
                onChange={() => handleAttendanceChange(student.id)}
              />
              <span className="student-name">{student.name}</span>
              <span className={`status ${student.isPresent ? 'present' : 'absent'}`}>
                {student.isPresent ? 'PRESENT' : 'ABSENT'}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AttendanceTracker;

