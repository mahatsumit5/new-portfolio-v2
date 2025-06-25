"use server";

import { connectToDatabase } from "..";
import Extra, { IExtra } from "../models/extra.model";

export const createExtra = async (
  obj: Pick<IExtra, "name" | "email" | "aboutMe" | "title">
) => {
  try {
    await connectToDatabase();
    const extra = await Extra.create(obj);
    console.log(extra);
    if (extra?._id) {
      return JSON.parse(
        JSON.stringify({
          status: "success",
          message: "Your extra information has been created",
          data: extra,
        })
      );
    } else {
      return JSON.parse(
        JSON.stringify({
          status: "error",
          message: "Error creating new extra information.",
        })
      );
    }
  } catch (error) {
    console.log(error);
  }
};

export const getExtra = async () => {
  try {
    await connectToDatabase();
    const extra = await Extra.findOne();
    return JSON.parse(JSON.stringify(extra));
  } catch (error) {
    console.log(error);
  }
};
