"use client";

import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import { ISkills } from "@/database/models/skills.model";

export function SkillCard({ skill: { title, image } }: { skill: ISkills }) {
  return (
    <CardContainer className="w-48 hover:scale-105 transition-transform duration-300 ease-in-out">
      <CardBody className="    ">
        <CardItem translateZ="100" className="w-full mt-4">
          <Image
            src={image}
            height="500"
            width="500"
            className="h-full w-full object-cover rounded-xl "
            alt="thumbnail"
          />
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
