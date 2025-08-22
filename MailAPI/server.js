import express from 'express';
import { config } from 'dotenv';
import DbCon from './libs/db.js';
import cors from 'cors'
import AuthRoutes from './routers/Auth.routes.js';
import employeeRoutes from './routers/employeeRoutes.js';
// import Home from '../../email_verification/src/comp/Home.js';
// import { verifyEmail } from './controllers/Auth.js';

const app=express();
config();
const PORT=process.env.PORT||8000;
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true, // if you're using cookies/auth headers
}));
app.use('/employees',employeeRoutes);
app.use('/Auth',AuthRoutes);

// const employeeDetails = await fetch('http://localhost:5000/employees', {
//     method: 'GET',
//     headers: {
//         'Content-Type': 'application/json', 
//      }
// });

// const data = await employeeDetails.json(); 
// console.log(data);


DbCon();
app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    })

