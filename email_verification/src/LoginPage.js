// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from './comp/AuthContext';
// import './comp/Login.css';
// // import bcryptjs from 'bcryptjs'

// const LoginPage = () => {
//   const [email, setMail] = useState('');
//   const [password, setPassword] = useState('');
//   const [enteredOtp, setEnteredOtp] = useState('');
//   const [generatedOtp, setGeneratedOtp] = useState('');
//   const [error, setError] = useState('');
//   const [otpSent, setOtpSent] = useState(false);
//   const [message,setMessage]=useState('');

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const generateOTP = async() => {
//     const otp =  Math.floor(100000 + Math.random() * 900000).toString();
//     setGeneratedOtp(otp);
//     setOtpSent(true);
//     // alert(`Your OTP is: ${otp}`); // For testing purpose

//     setMessage(`OTP sent to your email.`);
//     console.log(otp);
    

//     try {
//       // Send OTP to the backend to email it
//       await fetch('http://localhost:8000/Auth/send-verification', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email,
//           otp: otp,
//         }),
//       });
//     } catch (err) {
//       console.error('Failed to send OTP:', err);
//       setMessage('Failed to send OTP. Please try again.');
//     }
//   };

//   // const hashedPassword = bcryptjs.hashSync(password, 10);
//   const handleSubmit = async () => {
//     if (enteredOtp !== generatedOtp) {
//       setError('Invalid OTP');
//       return;
//     }
//     const result = await login(enteredOtp, email); // Using OTP as employeeId just to keep old logic
//     if (result.success) {
//       const rolePath = result.role.toLowerCase().replace(/\s/g, '');
//       navigate(`/${rolePath}`);
//     } else {
//       setError(result.message);
//     }
//   };

//   return (
//     <>
//     <div className='main'>
//       <h4>Login via OTP</h4>
//       <label>Email Number:</label><br />
//       <input
//         placeholder="Enter Email Number"
//         value={email}
//         onChange={(e) => setMail(e.target.value)}
//         className='input'
//       />
//       <br />
//       <label>Password:</label><br />
//       <input
//         placeholder="Enter Email Number"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         className='input'
//       />
//       <br />
//       <button onClick={generateOTP} className='button'>Generate OTP</button>
// {/* 
//       <p>Your OTP is: {generatedOtp}</p> 
//       */}
//       {otpSent && (
//         <>
//           {/* <label>Enter OTP:{generatedOtp}</label><br /> */}
//           <input
//             placeholder="Enter Your OTP"
//             value={enteredOtp}
//             onChange={(e) => setEnteredOtp(e.target.value)}
//             className='input'
//             />
//           <br />
//           <button onClick={handleSubmit} className='button'>Submit</button>
//         </>
//       )}
      
//         {message && <p>{message}</p>}
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//     </div>
//   <div>
//     <Link to='/home' >forget Password</Link>
//   </div>
//   </>
//   );
// };

// export default LoginPage;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './component/AuthContext';
import './component/Login.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [error, setError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const generateOTP = async () => {
    try {
      const res = await fetch('http://localhost:5000/employees');
      const employees = await res.json();

      const matchedUser = employees.find(
        emp => emp.email === email && emp.password === password
      );

      if (!matchedUser) {
        setMessage('Invalid email or password');
        return;
      }

      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      setOtpSent(true);
      setMessage(`OTP sent to your email.`);
      console.log('Generated OTP:', otp);

      await fetch('http://localhost:8000/Auth/send-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp }),
      });
    } catch (err) {
      console.error('Failed to send OTP:', err);
      setMessage('Failed to send OTP. Please try again.');
    }
  };

  const handleSubmit = async () => {
    setError('');

    if (enteredOtp !== generatedOtp) {
      setError('Invalid OTP');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      const rolePath = result.role.toLowerCase().replace(/\s/g, '');
      navigate(`/${rolePath}`);
    } else {
      setError(result.message);
    }
  };

  return (
    <>
      <div className='main'>
        <h4>Login via OTP</h4>

        <label>Email:</label><br />
        <input
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='input'
        /><br />

        <label>Password:</label><br />
        <input
          type='password'
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='input'
        /><br />

        <button onClick={generateOTP} className='button'>Generate OTP</button>

        {otpSent && (
          <>
            <input
              placeholder="Enter Your OTP"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
              className='input'
            /><br />
            <button onClick={handleSubmit} className='button'>Submit</button>
          </>
        )}

        {message && <p>{message}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>

      <div className='link'>
        <Link 
            to='/forgetPassword'
            style={{color:'blue', textDecorationLine:"none"}}
        >Forgot Password?</Link>
      </div>
    </>
  );
};

export default LoginPage;
