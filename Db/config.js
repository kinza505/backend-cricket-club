import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();
const dbConnect = async () => {
  try {
    await mongoose.connect("mongodb://kinzabilal9t_db_user:hJHU3VFLHa6HGLXq@ac-2ko06du-shard-00-00.rtavwdd.mongodb.net:27017,ac-2ko06du-shard-00-01.rtavwdd.mongodb.net:27017,ac-2ko06du-shard-00-02.rtavwdd.mongodb.net:27017/?ssl=true&replicaSet=atlas-89sq2v-shard-0&authSource=admin&appName=Cluster0/stadium");
    console.log('✅ DB connected');
  } catch (err) {
    console.error('❌ DB connection error:', err);
  }

};

dbConnect();
export default dbConnect;