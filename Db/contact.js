import mongoose from 'mongoose'; // 'require' ko 'import' mein badal diya

const userSchema = new mongoose.Schema({
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
}, { timestamps: true });

// 'module.exports' ko 'export default' mein badal diya
export default mongoose.model('contact', userSchema);