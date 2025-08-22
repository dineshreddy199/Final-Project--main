// import React, { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [employeeDetails, setEmployeeDetails] = useState([]);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     fetch('http://localhost:5000/employees')
//       .then(res => res.json())
//       .then(data => setEmployeeDetails(data))
//       .catch(err => console.error("Failed to fetch employee data:", err));
//   }, []);
 
//   const login = (otp, email,password) => {
//     const userEmail=employeeDetails.find(emp => emp.email === email);
//     const userPassword=employeeDetails.find(pwd => pwd.password === password);
//     const foundUser =(userEmail && userPassword)
//     if (foundUser) {
//       setUser(foundUser);
//       return { success: true, role: foundUser.role };
//     } else {
//       if(!userEmail){
//       return { success: false, message: "Invalid email Id" };
//       }else{
//         return { success: false, message: "Invalid Password" };
//       }
//     }
//   };

//   const logout = () => setUser(null);

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [employeeDetails, setEmployeeDetails] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/employees')
      .then(res => res.json())
      .then(data => setEmployeeDetails(data))
      .catch(err => console.error("Failed to fetch employee data:", err));
  }, []);

  const login = (email, password) => {
    const foundUser = employeeDetails.find(
      user => user.email === email && user.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      return { success: true, role: foundUser.role };
    } else {
      const emailExists = employeeDetails.some(user => user.email === email);
      return {
        success: false,
        message: emailExists ? "Invalid Password" : "Invalid Email"
      };
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
