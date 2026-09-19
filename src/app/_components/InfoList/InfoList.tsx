"use client";
import React, { memo } from "react";
import { Button } from "@/_components/Button";
import { InfoCard } from "@/_components/InfoCard";
import { INFO } from "./_constants";

type InfoListProps = {
  [key: string]: any;
};

export const InfoList = memo(() => {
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
});
