"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/_components/Button";
import {
  DataTable,
  type DataTableColumn,
} from "@/_components/DataTable/DataTable";
import { useCounterStore } from "@/store/counter";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DistanceCard } from "@/_components/DistanceCard";
import { InfoCard } from "@/_components/InfoCard";
import { CustomSection } from "@/_layouts/CustomSection";
import {
  CONTACTS_DATA,
  FAQ_TEXT,
  LABEL,
  MOTIVATIONAL_TEXT,
  PRIZE_FUND_TEXT,
  SOCIAL_NETWORKS_TEXT,
  SWIMMING_SHEDULE_TEXT,
  SWIMS_INFO,
  SWIMS_INFO_2,
  TITLE,
} from "./_constants";
import { ParentsInfoCard } from "@/_components/ParentsInfoCard";
import { RunningString } from "@/_components/RunningString";
import { Text } from "@/_components/Text";
import { IconCard } from "@/_components/IconCard";
import Icon1 from "../../../../public/icons/svg1.svg";
import { ColoredButton } from "@/_components/ColoredButton";
import { FAQCard } from "@/_components/FAQCard";
import { IconCard2 } from "@/_components/IconCard2";
import { TournamentCtaButton } from "@/_components/TournamentCtaButton";
import { IconButton } from "@/_components/IconButton";
import VK from "@/../public/icons/vk.svg";
// import * as TELEGRAM from "@/../public/icons/telegram.svg";

async function fakeFetchGreeting() {
  await new Promise((r) => setTimeout(r, 350));
  return { message: "Привет! React Query работает." };
}

type UserRow = {
  id: string;
  place: string;
  date: string;
  age: string;
  status: "active" | "invited";
};
type SearchParamsProps = {
  searchParams: {
    place: string;
    date: string;
    age: string;
  };
};

const DISTANCES = [
  {
    swimmingStyle: "Дельфин",
    swimmingDistances: ["50 м", "100 м"],
  },
  {
    swimmingStyle: "Спина",
    swimmingDistances: ["50 м", "100 м"],
  },
  {
    swimmingStyle: "Брасс",
    swimmingDistances: ["50 м", "100 м"],
  },
  {
    swimmingStyle: "Вольный",
    swimmingDistances: ["50 м", "100 м"],
  },
  {
    swimmingStyle: "Комплекс",
    swimmingDistances: ["50 м", "100 м"],
  },
];
export default function CompetitionPage({ searchParams }: SearchParamsProps) {
  // const { count, inc, dec, reset } = useCounterStore();

  const { place, age, date } = searchParams;
  // const greeting = useQuery({
  //   queryKey: ["greeting"],
  //   queryFn: fakeFetchGreeting,
  // });

  // const [page, setPage] = useState(1);

  return (
    <>
      <main className="mx-auto flex min-h-screen flex-col">
        <CustomSection background="white" className="h-[1500px]">
          <img src="/assets/logo.png" className="h-[72px]" />
          <div className="flex items-center justify-between">
            <InfoCard title={date} text="11:30-14:30" />
            <div className="flex flex-col justify-center items-between">
              <Text
                size="xl"
                font="rubik"
                weight="bold"
                position="center"
                className="w-[430px]"
              >
                {TITLE}
              </Text>
              <Text as="p" size="sm" weight="bold" position="center">
                Участвуй в здоровом будущем{" "}
              </Text>
            </div>
            <InfoCard title={place} text={`возраст ${age}`} />
          </div>

          <div className="flex justify-between items-end mt-[360px]">
            <div className="h-[207px] ml-[24px]">
              {/* <IconCard text="Крепкий ребенок" icon={Icon1} />
              <IconCard text="Здоровые интересы" icon={Icon1} />
              <IconCard text="Хорошая компания" icon={Icon1} /> */}
            </div>
            <div className="flex flex-col items-end">
              <Button className="mr-6 mt-2" onClick={() => false}>
                Регламент
              </Button>
              <Button className="mr-6 mt-2" onClick={() => false}>
                Зарегистрироваться
              </Button>
            </div>
          </div>
          <div className="flex flex-col items-center mt-[210px]">
            <Text
              size="md"
              color="white"
              position="center"
              className=" w-[495px]"
            >
              {LABEL}
            </Text>
            <TournamentCtaButton
              containerClassName="mr-6 mt-12"
              onClick={() => false}
            />
          </div>
          <img
            src="/assets/swimmer2.png"
            className="absolute bottom-0 w-full h-[1171px] -z-10"
          />
        </CustomSection>
        <div className="max-w-4xl mx-auto">
          <CustomSection title="Выбери дистанцию" background="white">
            <div className="flex justify-between">
              {DISTANCES.map(({ swimmingStyle, swimmingDistances }) => (
                <DistanceCard
                  key={swimmingStyle}
                  swimmingStyle={swimmingStyle}
                  swimmingDistances={swimmingDistances}
                />
              ))}
            </div>
          </CustomSection>
          <CustomSection title="Программа" background="white">
            {SWIMS_INFO_2.map(
              ({ time, buttons, details, competitionEvent }, index) => (
                <ParentsInfoCard
                  key={index}
                  time={time}
                  buttons={buttons}
                  details={details}
                  competitionEvent={competitionEvent}
                />
              )
            )}
          </CustomSection>
          <RunningString text={SOCIAL_NETWORKS_TEXT} />
          <div className="flex flex-col items-center py-[300px] bg-white">
            <Text size="xxl" weight="bold">
              2026
            </Text>
            <Text size="xl" weight="bold">
              ПРИЗЫ
            </Text>
          </div>
          <div className="flex rounded-3xl bg-custom-cyan p-[24px] mx-[24px] justify-between">
            <Text size="md">
              Следи за нами в соц сетях и узновай о событиях первым
            </Text>
            <Button variant="colored" className="ml-12c">
              Подписаться
            </Button>
          </div>
          <CustomSection title="FAQ">
            {FAQ_TEXT.map(({ answer, text }) => (
              <FAQCard key={answer} text={text} answer={answer} />
            ))}
          </CustomSection>
          <CustomSection title="Плавать здорово!" direction="row">
            <div className="flex w-full mt-8">
              {MOTIVATIONAL_TEXT.map(({ title, text, icon }) => (
                <IconCard2
                  className="mr-12c"
                  icon={icon}
                  key={title}
                  text={text}
                  title={title}
                />
              ))}
            </div>
          </CustomSection>
        </div>
        <footer className="w-full rounded-t-3xl bg-[#4054B2] px-6 py-8 text-white shadow-[0_20px_55px_rgba(25,40,105,0.35)] sm:px-10 sm:py-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-7 grid  content-between ">
              <h2
                className="leading-[0.95] text-white"
                style={{
                  fontFamily: '"Rubik One", sans-serif',
                  fontSize: "124px",
                }}
              >
                Участвуй
                <br />в <span className="text-[#60F5DD]">здоровом</span>
                <br />
                будущем
              </h2>

              <div>
                <TournamentCtaButton />
              </div>
            </div>

            <div className="flex relative sm:p-6">
              <div className="w-[60%] relative h-full h-[430px] w-[320px] text-sm text-white/95 sm:text-base">
                <div className="absolute left-14 top-[332px] w-[240px] -rotate-[14deg] rounded-xl border border-white/25 bg-white/15 px-4 py-3 shadow-[0_10px_25px_rgba(8,19,67,0.35)] backdrop-blur-sm">
                  С SPN c 10 лет
                </div>
                <div className="absolute left-8 top-[244px] w-[220px] -rotate-[7deg] rounded-xl border border-white/25 bg-white/15 px-4 py-3 shadow-[0_10px_25px_rgba(8,19,67,0.35)] backdrop-blur-sm">
                  КМС
                </div>
                <div className="absolute left-2 top-[152px] w-[248px] rotate-[1deg] rounded-xl border border-white/25 bg-white/15 px-4 py-3 shadow-[0_10px_25px_rgba(8,19,67,0.35)] backdrop-blur-sm">
                  учусь в Высшей школе экономики
                </div>
                <div className="absolute left-10 top-[78px] w-[260px] rotate-[9deg] rounded-xl border border-white/25 bg-white/15 px-4 py-3 shadow-[0_10px_25px_rgba(8,19,67,0.35)] backdrop-blur-sm">
                  ЕГЭ математика 100 баллов
                </div>
                <div className="absolute left-14 top-0 w-[248px] rotate-[16deg] rounded-xl border border-white/25 bg-white/15 px-4 py-3 shadow-[0_10px_25px_rgba(8,19,67,0.35)] backdrop-blur-sm">
                  ЕГЭ физика 100 баллов
                </div>
              </div>
              <div className="overflow-hidden">
                <img
                  src="/assets/cool.png"
                  alt="Мальчик вид сверху"
                  className="w-full h-[600px] object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid items-center gap-4 pt-5 text-xs sm:grid-cols-3 sm:text-sm">
            <div className="text-left text-white/90 text-md">
              CANSWIM @ 2026
            </div>
            <a
              href="#"
              className="text-md text-center text-white underline underline-offset-4 hover:text-sky-200"
            >
              Политика обработки персональных данных
            </a>
            <div className="flex items-center gap-3 float-left">
              <button
                type="button"
                className="flex  shrink-0 items-center justify-center rounded-full border border-white/45 bg-white/10 transition hover:bg-white/25"
                onClick={() => {}}
                aria-label="VK"
              >
                <VK className="h-[60px] w-[60px] [&_.fil0]:fill-white [&_.fil1]:fill-[#4054B2]" />
              </button>
              {/* <button
              type="button"
              className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-white/45 bg-white/10 transition hover:bg-white/25"
              onClick={() => {}}
              aria-label="VK"
            ><TELEGRAM className="h-3 w-3 [&_.fil0]:fill-white [&_.fil1]:fill-[#4054B2]" />
            </button>   */}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
