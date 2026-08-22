"use client";
import React, { memo } from "react";
import { Button } from "@/_components/Button";

type InfoListProps = {
  [key: string]: any;
};

export const InfoList = memo(() => {
  console.log("InfoList");

  return (
    <>
      <Button variant="orange" onClick={() => false}>
        Что нужно из документов?
      </Button>
      <Button variant="orange" onClick={() => false}>
        Какие дистанции?
      </Button>
      <Button variant="orange" onClick={() => false}>
        Это безопасно?
      </Button>
    </>
  );
});
