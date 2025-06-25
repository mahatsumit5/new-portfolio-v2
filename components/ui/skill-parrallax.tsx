"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Spotlight } from "./spotlight";
import { ISkills } from "@/database/models/skills.model";
import { IExtra } from "@/database/models/extra.model";

export const SkillParrallax = ({
  skills,
  extra,
}: {
  skills: ISkills[];
  extra: IExtra;
}) => {
  const numberOfSkills = skills.length;
  const numberOfRows = Math.ceil(numberOfSkills / 7);
  console.log("Number of rows:", numberOfRows);
  const firstRow = skills.slice(0, 6);
  const secondRow = skills.slice(6, 12);
  const thirdRow = skills.slice(12, numberOfSkills);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 500]),
    springConfig
  );
  return (
    <div
      ref={ref}
      className="h-[230vh]    antialiased relative flex flex-col  [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header extra={extra} />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row space-x-reverse space-x-20 mb-20 ">
          {firstRow.map((skill) => (
            <SkillCard skill={skill} translate={translateX} key={skill._id} />
          ))}
        </motion.div>
        <motion.div className="flex flex-row  mb-20 space-x-20  ">
          {secondRow.map((skill) => (
            <SkillCard
              skill={skill}
              translate={translateXReverse}
              key={skill._id}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 ">
          {thirdRow.map((skill) => (
            <SkillCard skill={skill} translate={translateX} key={skill._id} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = ({ extra }: { extra: IExtra }) => {
  return (
    <div className=" relative w-full flex flex-col items-center">
      <div className="relative flex h-[40rem] w-full overflow-hidden rounded-md  antialiased md:items-center md:justify-center glass-effect">
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl p-4 pt-20 md:pt-0">
          <h1 className="bg-opacity-50 bg-gradient-to-r from-primary to-secondary bg-clip-text text-center text-4xl font-bold text-transparent md:text-7xl">
            Sumit Mahat <br /> Software Developer
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-center text-base font-normal text-foreground">
            {extra?.aboutMe}
          </p>
        </div>
      </div>
    </div>
  );
};

export const SkillCard = ({
  skill,
  translate,
}: {
  skill: ISkills;
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={skill._id}
      className="group/product h-40 w-44 relative flex-shrink-0"
    >
      <Link
        href={skill.title}
        className="block group-hover/product:shadow-2xl "
      >
        <Image
          src={skill.image}
          height="600"
          width="600"
          className="object-cover object-left-top absolute h-full w-full inset-0"
          alt={skill.title}
        />
      </Link>
      <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 bg-accent text-accent-foreground px-2 py-1 rounded-md  font-semibold transition-opacity duration-300">
        {skill.title}
      </h2>
    </motion.div>
  );
};
