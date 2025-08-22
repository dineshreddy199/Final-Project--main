import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import bcryptjs from 'bcryptjs';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const generateAndSendOtp = async () => {
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);
    setMessage(`OTP sent to your email.`);
    console.log(otpCode);
    console.log(`password :${setPassword} conformPwd :${setConfirmPassword}`);
    
    

    try {
      await fetch('http://localhost:8000/Auth/send-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp: otpCode }),
      });
    } catch (err) {
      console.error('Failed to send OTP:', err);
      setMessage('Failed to send OTP. Please try again.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password validation
    if (password !== confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    // OTP validation
    if (otp !== generatedOtp) {
      setMessage('Invalid OTP!');
      return;
    }

    try {
      // Check if user/email exists
      const response = await fetch('http://localhost:5000/employees');
      const data = await response.json();

      const existingUser = data.find((emp) => emp.email === email);

      if (!existingUser) {
        setMessage('Email not found in employee records.');
        return;
      }

          // const hashedPassword = bcryptjs.hashSync(password, 10);
      // Update password
      const updateResponse = await fetch(`http://localhost:5000/employees/${existingUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      if (updateResponse.ok) {
        setMessage('Password updated successfully!');
        navigate('/loginPage');
      } else {
        setMessage('Failed to update password.');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Server error. Please try again.');
    }
  };

  const frameBody={
        width:"450px",
        height:"400px",
        position:"absolute",
        left:"350px",
        top:"150px",
        border:"2px solid green",
        alignContent:"center",
        backgroundColor:"#A8B2C9",
      }

  const valueStyle={
    border:"2px solid pink",
    margin:"-3px 0px 0px 0px",
    width:"250px",
  }
  const lableStyle={
    // border:"2px solid #888888",
    fontWeight:"500",
  }
  const boxDiv={
    position:"relative",
    left:"105px",
    width:"250px",
    fontWeight:"400",
    margin:"0px 0px 10px 0px"
    }
  const sendOtp={
    border:"2px solid pink",
    margin:"-3px 0px 0px 0px",
    width:"120px",
    height:"40px",
    position:"relative",
    left:"50px",
    borderRadius:"12px",
    fontWeight:"700",
    color:"#f5a613ff"
  }

  return (
    <div 
      style={frameBody}
    >
        <h1 style={{marginLeft:"50px"}}>Register with OTP</h1>
      <div style={boxDiv}>
        <label style={lableStyle}>Email</label><br/>
        <input
          type='email'
          value={email}
          style={valueStyle}
          onChange={(e) => setEmail(e.target.value)}
          /><br />
          </div>

        <div style={boxDiv}>
        <label style={lableStyle}>Create Password</label><br/>
        <input
          type='password'
          value={password}
          style={valueStyle}
          onChange={(e) => setPassword(e.target.value)}
          /><br />
         </div> 


        <div style={boxDiv}>
        <label style={lableStyle}>Confirm Password</label><br/>
        <input
          type='password'
          value={confirmPassword}
          style={valueStyle}
          onChange={(e) => setConfirmPassword(e.target.value)}
          /><br />
        </div>
        <div style={boxDiv}>
        <button style={sendOtp} onClick={generateAndSendOtp}>Generate OTP</button><br />
        </div>
        {generatedOtp && (
          <>
        <div style={boxDiv}>
        <input
          type='text'
          value={otp}
          style={valueStyle}
          onChange={(e) => setOtp(e.target.value)}
          placeholder='Enter OTP'
          /><br />
          </div>
        <div style={boxDiv}>
        <input style={sendOtp} type='submit' onClick={handleSubmit} value='Register' />
        <br />
        {message && <p>{message}</p>}
        </div>
      </>
    )}
      {/* </center> */}
    </div>
  );
};

export default ForgetPassword;
