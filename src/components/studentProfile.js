import student from '../data/student';
import './studentProfile.css';
import { useState } from 'react';
function StudentProfile() {
    const [isOnline, setIsOnline] = useState(student.isOnline);
  return (
    <div> 
        <div className='profile'>
            <img src={student.avatar} alt={student.fullName} />
            <div className='info'>
                <h2>{student.fullName}</h2>
                <p>Student Profile Card</p>
                <p><b>Student ID:</b> {student.studentId}</p>
            </div>
               
        </div>
      
      <div>
        <h3>Information</h3>
        {student.fullName} {student.studentId} {student.className} subject {student.subject}
       
      </div>
        <p>Class: {student.className}</p>
        <p>Subject: {student.subject}</p>
        <h3>Hobbies </h3>
         <p>{student.hobbies.join(', ')}</p> 
         <div>
            <h3>Current Status</h3> 
            <div className ='status'>
                <p>{isOnline ? 'Online' : 'Offline'} --</p>
                <p>
                    {isOnline
                         ? 'Student is available now'
                        : 'Student is not available now'}
                </p>
            </div>
              

         </div>
         <button onClick={() => setIsOnline(!isOnline)}>
        {isOnline ? 'Switch to offline' : 'Switch to online'}
      </button>
        
      
    </div>
  )
}

export default StudentProfile;