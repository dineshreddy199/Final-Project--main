import nodemailer from "nodemailer";
import { Verification_Email_Template } from "./EmailTemplate.js";

export const transporter = nodemailer.createTransport({
  service: 'gmail',  
  auth: {
    user: 'dinesh.chintu199@gmail.com',  
    pass: 'rojt qwro pndc lwwn', 
  },
});

export const SendEmail = async(email,verificationCode)=>{
    try {
    const response = await transporter.sendMail({
      from: '"Account Verification" <dinesh.chintu199@gmail.com>', // Correct 'from' address
      to: email,  // Correct 'to' address
      subject: "Hello ✔",
      text: "Hello world?",  // Plain-text body
      html: Verification_Email_Template.replace("{verificationCode}",verificationCode),  // HTML body
    // html:verificationCode,
    });

    console.log("Email sent successfully: " + response.response);
    } catch (error) {
        
    }
}
