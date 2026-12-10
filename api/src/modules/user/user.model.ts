import { db } from "../../config/db.ts";

export interface User {
  _id: string;
  operatorId: string;
  code: string;
  name: string;
  totalSeats: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}


export const userCollection = db.collection<User>('trains') 