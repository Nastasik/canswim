"use client";
import React, { memo } from "react";
import { Button } from "@/_components/Button";

type HeaderProps = {
  [key: string]: any;
};

export const Header = memo(({}: HeaderProps) => {
  console.log("Header");

  // const [isMobile, setIsMobile] = useState(false);

  // useEffect(() => {
  //   const resizeHandler = () => {
  //     //if (window.matchMedia("(max-width: 768px)").matches) {
  //     if (window.innerWidth < 768) {
  //       // Экраны уже 768 пикселей (смартфоны и планшеты)
  //       setIsMobile(true);
  //     } else {
  //       setIsMobile(false);
  //     }
  //   };
  //   window.addEventListener("resize", resizeHandler);
  //   return () => window.removeEventListener("resize", resizeHandler);
  // }, []);

  return (
    <header className="relative p-8 flex items-center justify-between">
      <img src="/assets/logo.png" className="h-[72px]" />
      <div>
        <Button variant="link" size="sm">
          О нас
        </Button>
        <Button variant="link" onClick={() => false} className="mt-6">
          Регламент
        </Button>
      </div>
      <div>
        <Button className="mr-6" variant="primary" onClick={() => false}>
          Участвовать
        </Button>

        <Button variant="orange">Контакты</Button>
      </div>
    </header>
  );
});
