"use server";

import { hashPassword } from "@/lib/helper";
import { connectToDatabase } from "../index";
import User from "../models/user.model";

// import { connectToDatabase } from "../index";
// import User from "../mongodb/models/user.models";

// export const createUser = async (user) => {
//   try {
//     await connectToDatabase();
//     const res = await User.create(user);
//     return JSON.parse(JSON.stringify(res));
//   } catch (error) {
//     console.log(error);
//   }
// };
export const getUser = async (email: string) => {
  try {
    await connectToDatabase();
    const res = await User.findOne({ email: email }).lean();
    console.log("this is user", res);
    return JSON.parse(JSON.stringify(res));
  } catch (error) {
    console.log(error);
  }
};

export const updatePassword = async (email: string, password: string) => {
  try {
    await connectToDatabase();
    password = await hashPassword(password);
    const res = await User.findOneAndUpdate({ email: email }, { password });
    return JSON.parse(JSON.stringify(res));
  } catch (error) {
    console.log(error);
  }
};
