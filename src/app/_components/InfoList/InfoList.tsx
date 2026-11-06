// "use client";
import React from "react";
import { InfoCard } from "@/_components/InfoCard";
import { INFO } from "./_constants";

export const InfoList = () => {
  console.log("InfoList");

  return (
    <>
      {INFO.map(({ text, title, key }) => (
        <InfoCard
          key={key}
          className=""
          title={title}
          text={text}
          textPosition="center"
        />
      ))}
    </>
  );
};
