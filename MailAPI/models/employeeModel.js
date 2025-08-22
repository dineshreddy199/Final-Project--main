import mongoose, { Schema } from 'mongoose';

const employeeSchema = new Schema({
  employeeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true },
  designation: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  password: { type: String, required: true, default: "123456" },
  isVerified: { type: Boolean, default: false },
  verificationCode: { type: String },
}, { timestamps: true });

const Employee=mongoose.model('Employee', employeeSchema)
export default Employee ;
