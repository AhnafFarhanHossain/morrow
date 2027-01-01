import Mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passHash: string;
  
}

const User = new Schema({
  name: { type: String, required: true }
})