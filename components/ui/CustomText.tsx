import React, { FC } from "react";

type props = { text: string; size?: string };
const CustomText: FC<props> = ({ text, size = "text-4xl" }) => {
  return <p className={`  text-foreground ${size} font-bold   `}>{text}</p>;
};

export default CustomText;
