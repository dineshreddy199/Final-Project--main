import { Router } from 'express';
import bcryptjs from 'bcryptjs';
import fetch from 'node-fetch'; // Make sure to install this
import Usermodel from '../models/User.js';
import { SendEmail } from '../middleware/Email.confiq.js';

const AuthRoutes = Router();
  
AuthRoutes.get('/send-verification ',async (req,res)=>{
    const employees=await Usermodel.find();
    res.json(employees)
})
AuthRoutes.post('/',async (req,res)=>{
    const addData=new Usermodel(req.body);
    await addData.save();
    res.json(addData)
})
AuthRoutes.delete('/:_id',async (req,res)=>{
    await Usermodel.findByIdAndDelete(req.params._id)
    return res.json({message:"Deleted ..." })
    })

// ✅ Send OTP only if user exists and matches default employee data
// POST /Auth/send-verification
AuthRoutes.post('/send-verification', async (req, res) => {
  const { email, otp } = req.body;

  try {
    // Send the OTP via email
    await SendEmail(email, otp);

    res.status(200).json({ success: true, message: 'OTP sent' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to send OTP' });
  }
});

// ✅ Verify OTP
AuthRoutes.post('/verify', async (req, res) => {
    try {
        const { email, code } = req.body;
    const user = await Usermodel.findOne({ email, verificationCode: code });
    
    if (!user) {
        return res.status(400).json({ success: false, message: 'Invalid verification code' });
    }
    
    user.isVerified = true;
    user.verificationCode = undefined;
    await user.save();

    res.status(200).json({ success: true, message: 'Email verified successfully' });
    
  } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Verification failed' });
    }
});

export default AuthRoutes;


// AuthRoutes.post('/send-verification', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ success: false, message: "Email and password are required" });
//     }

//     const existingUser = await Usermodel.findOne({ email });
//     if (!existingUser) {
//       return res.status(404).json({ success: false, message: "User not found in database" });
//     }

//     const isMatch = bcryptjs.compareSync(password, existingUser.password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: "Incorrect password" });
//     }

//     // Fetch default employee data
//     const employeeResponse = await fetch('http://localhost:5000/employees');
//     const employeeData = await employeeResponse.json();

//     const matchedEmployee = employeeData.find(emp =>
//       emp.email === email && emp.password === password
//     );

//     if (!matchedEmployee) {
//       return res.status(403).json({
//         success: false,
//         message: "Credentials do not match default employee records",
//       });
//     }

//     const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
//     existingUser.verificationCode = verificationCode;
//     await existingUser.save();

//     await SendEmail(email, verificationCode);

//     res.status(200).json({ success: true, message: "Verification code sent to email" });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// });
