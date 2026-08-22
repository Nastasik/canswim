"use client";
import React, { memo, useCallback, useEffect, useState } from "react";
import { Text } from "@/_components/Text";
import { Button } from "@/_components/Button";
import HeaderBackground from "../../../../public/icons/header.svg";
import BigHeaderBackground from "../../../../public/icons/header-big.svg";

type TitleSectionProps = {
  [key: string]: any;
};

export const TitleSection = memo(() => {
  console.log("TitleSection");

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const resizeHandler = () => {
      //if (window.matchMedia("(max-width: 768px)").matches) {
      if (window.innerWidth < 768) {
        // Экраны уже 768 пикселей (смартфоны и планшеты)
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener("resize", resizeHandler);
    return () => window.removeEventListener("resize", resizeHandler);
  }, []);

  return isMobile ? (
    <section className="m-auto relative p-20 flex items-center w-full h-[64rem] flex-col max-w-5xl">
      <div className={`absolute top-0 left-0 right-0 bottom-0 flex z-[1]`}>
        <HeaderBackground
          preserveAspectRatio="none"
          className={`flex rounded-2xl w-full h-full`}
        />
      </div>
      <Text
        size="xls"
        font="alumnisans"
        weight="semibold"
        className="text-white text-center tracking-tight  m-16 mt-6"
      >
        Соревнования по плаванию для детей
      </Text>
      <Text size="sm" font="montserrat" className="text-white">
        Плавание это по-любви
      </Text>
      <div className="absolute bottom-[70px]">
        <Button className="mr-6" variant="primary" onClick={() => false}>
          Участвовать
        </Button>
        <Button variant="primary" onClick={() => false} className="mt-6">
          Регламент
        </Button>
      </div>
    </section>
  ) : (
    <section className="m-auto relative py-20 flex items-between w-full h-auto">
      <div className={`absolute top-0 left-0 right-0 bottom-0 flex z-[1]`}>
        <BigHeaderBackground
          preserveAspectRatio="none"
          className={`flex rounded-2xl w-full h-full`}
        />
      </div>
      <div className="flex flex-col items-center justify-center">
        <Text
          size="xls"
          font="alumnisans"
          weight="semibold"
          className="text-white text-center tracking-tight  m-16 mt-6"
        >
          Соревнования по плаванию для детей
        </Text>
        <Text size="sm" font="montserrat" className="text-white">
          Плавание это по-любви
        </Text>
      </div>
      <div className="flex flex-col items-baseline justify-end p-5 mt-[250px]">
        <Button className="mr-6" variant="primary" onClick={() => false}>
          Участвовать
        </Button>
        <Button variant="primary" onClick={() => false} className="mt-6">
          Регламент
        </Button>
      </div>
    </section>
  );
});
