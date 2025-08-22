// import { transporter } from "./Email.confiq.js";
// import { Verification_Email_Template } from "./EmailTemplate.js";

// export const SendVerificationCode=async(email,verificationCode)=>{
//     try {
//     const response = await transporter.sendMail({
//       from: '"Account Verification" <dinesh.chintu199@gmail.com>', // Correct 'from' address
//       to: email,  // Correct 'to' address
//       subject: "Hello ✔",
//       text: "Hello world?",  // Plain-text body
//       html: Verification_Email_Template.replace("{verificationCode}",verificationCode),  // HTML body
//     // html:verificationCode,
//     });

//     console.log("Email sent successfully: " + response.response);
//     } catch (error) {
        
//     }
// }

// // import { transporter } from "./Email.confiq.js";

// // export const SendVerificationCode = async (email, verificationCode) => {
// //   try {
// //     const response = await transporter.sendMail({
// //       from: '"Account Verification" <dinesh.chintu199@gmail.com>',
// //       to: email,
// //       subject: "Email Verification",
// //       html: `<b>Your verification code is: ${verificationCode}</b>`,
// //     });

// //     console.log("Email sent successfully:", response.response);
// //   } catch (error) {
// //     console.error("Email error:", error);
// //   }
// // };

// // SendEmail();
