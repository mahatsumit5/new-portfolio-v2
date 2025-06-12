"use server";

import { connectToDatabase } from "../index";
import Skill from "../models/skills.model";

export const getActiveSkills = async () => {
  try {
    await connectToDatabase();

    const skills = await Skill.find({ status: "Active" });

    if (skills?.length) {
      return JSON.parse(JSON.stringify(skills));
    } else {
      return JSON.parse(
        JSON.stringify({
          status: "error",
          message: "Error getting  skill.",
        })
      );
    }
  } catch (error) {
    console.log(error);
  }
};
