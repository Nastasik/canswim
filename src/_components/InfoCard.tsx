import * as React from "react";
import { Text } from "./Text";

type InfoCardProps = {
  title?: string;
  text?: string;
  titlePosition?: "between" | "center";
  textPosition?: "between" | "center";
  padding?: "0" | "8" | "16";
  className?: string;
  img?: string;
  imgPosition?: "absolute" | "right";
  imgSize?: "180x80" | "200xauto";
};

export function InfoCard({
  className = "",
  img,
  title,
  text,
  padding = "0",
  titlePosition = "between",
  textPosition = "between",
  imgPosition = "absolute",
  imgSize = "180x80",
}: InfoCardProps) {
  const TITLE_POSITION: any = {
    between: "flex w-full justify-between",
    center: "flex w-full justify-center",
  };

  const TEXT_POSITION: any = {
    between: "flex w-full justify-between",
    center: "flex w-full justify-center",
  };

  const PADDING: any = {
    "0": "",
    "8": "p-2",
    "16": "p-4",
  };

  const IMG_POSITION: any = {
    absolute: "absolute top-0 left-[-10px]",
    right: "absolute top-10 right-10",
  };

  const IMG_SIZE: any = {
    "180x80": "m-180 h-80",
    "200xauto": "w-[200px] h-auto",
  };

  return (
    <div className={`relative p-2 w-full`}>
      <div
        className={`${className} flex ${TEXT_POSITION[textPosition]} text-custom-blue  flex-col p-2`}
      >
        {title ? (
          <Text as="h2" size="md">
            {title}
          </Text>
        ) : null}
        <Text size="xs">{text}</Text>
      </div>
      {/* <div className={`${className} p-2`}> */}
      {img ? (
        <img
          className={`${IMG_POSITION[imgPosition]} max-w-lg ${IMG_SIZE[imgSize]} object-cover`}
          src={img}
          alt=""
        />
      ) : null}
      {/* </div> */}
    </div>
  );
}
