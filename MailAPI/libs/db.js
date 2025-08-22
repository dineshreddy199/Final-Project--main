import mongoose from "mongoose";

const DbCon=async()=> {
      try{
        await mongoose.connect(process.env.MongoDB_URL)
        console.log("MongoDB Connected");
        console.log();
        
        console.log(process.env.MongoDB_URL);
        
    }catch(err){
        console.log('mongodb connection error',err);
        
    }

}

export default DbCon

// import mongoose from 'mongoose';

// const DbCon = async () => {
//     try {
//         await mongoose.connect(process.env.MongoDB_URL, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true
//         });
//         console.log("MongoDB Connected @(libs/db.js)");
//     } catch (err) {
//         console.error('MongoDB connection error:', err);
//         process.exit(1); // Exit process if the DB connection fails
//     }
// };

// export default DbCon;
