"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/_components/Button";
import { DataTable, type DataTableColumn } from "@/_components/DataTable";
import { useCounterStore } from "@/store/counter";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DistanceCard } from "@/_components/DistanceCard";
import { InfoCard } from "@/_components/InfoCard";
import { CustomSection } from "@/_layouts/CustomSection";
import { CONTACTS_DATA, FAQ_TEXT, LABEL, MOTIVATIONAL_TEXT, PRIZE_FUND_TEXT, SOCIAL_NETWORKS_TEXT, SWIMMING_SHEDULE_TEXT, SWIMS_INFO, SWIMS_INFO_2, TITLE } from "./_constants";
import { ParentsInfoCard } from "@/_components/ParentsInfoCard";
import { RunningString } from "@/_components/RunningString";
import { Text } from "@/_components/Text";
import { IconCard } from "@/_components/IconCard";
import Icon1 from "../../../../public/icons/svg1.svg";
import { ColoredButton } from "@/_components/ColoredButton";
import { FAQCard } from "@/_components/FAQCard";
import { IconCard2 } from "@/_components/IconCard2";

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
  searchParams : {
  place: string;
  date: string;
  age: string;
}}

const DISTANCES = [
  {
    swimmingStyle: "Дельфин",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Спина",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Брасс",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Вольный",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Комплекс",
    swimmingDistances: ["50 м", "100 м"]
  },
]
export default function CompetitionPage({ searchParams }: SearchParamsProps) {
  // const { count, inc, dec, reset } = useCounterStore();

const {place, age, date} = searchParams;
  // const greeting = useQuery({
  //   queryKey: ["greeting"],
  //   queryFn: fakeFetchGreeting,
  // });

  // const [page, setPage] = useState(1);

  return (
    <>
    <main className="mx-auto flex min-h-screen flex-col">
      <CustomSection background="white" className="h-[1500px]">
        <img src='/assets/logo.png' className="h-[72px]"/>
        <div className="flex items-center justify-between">
          <InfoCard title={date} text="11:30-14:30" />
          <div className="flex flex-col justify-center items-between">
            <Text size="xl" font="rubik" weight="bold" position="center" className="w-[430px]">{TITLE}</Text>
            <Text as="p" size="sm" weight="bold" position="center">Участвуй в здоровом будущем </Text>
          </div>
          <InfoCard title={place} text={`возраст ${age}`} />
        </div>
        <div className="flex justify-between items-end mt-[360px]">
          <div className="h-[207px] ml-[24px]">
            <IconCard text="Крепкий ребенок" icon={Icon1} />
            <IconCard text="Здоровые интересы" icon={Icon1} />
            <IconCard text="Хорошая компания" icon={Icon1} />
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
          <Text size="md" color="white" position="center" className=" w-[495px]">{LABEL}</Text>
          <Button className="mr-6 mt-12" onClick={() => false}>
              Хочу на турнир SPN
          </Button>      
        </div>
        <img src="/assets/swimmer2.png" className="absolute bottom-0 w-full h-[1171px] -z-10"/>
      </CustomSection>
      <CustomSection title="Выбери дистанцию" background="white">
        <div className="flex justify-between">
          {DISTANCES.map(({swimmingStyle, swimmingDistances}) => <DistanceCard key={swimmingStyle} swimmingStyle={swimmingStyle} swimmingDistances={swimmingDistances}/> )}
        </div>
      </CustomSection>
      <CustomSection title="Программа" background="white">
        {SWIMS_INFO_2.map(({time, buttons, details, competitionEvent}, index) => <ParentsInfoCard key={index} time={time} buttons={buttons} details={details} competitionEvent={competitionEvent} /> )}
      </CustomSection>
      <RunningString text={SOCIAL_NETWORKS_TEXT} />
      <div className="flex flex-col items-center py-[300px] bg-white">
        <Text size="xxl" weight="bold">2026</Text>
        <Text size="xl" weight="bold">ПРИЗЫ</Text>
      </div>
      <div className="flex rounded-3xl bg-custom-cyan p-[24px] mx-[24px] justify-between">
        <Text size="md">
          Следи за нами в соц сетях 
и узновай о событиях первым
        </Text >
        <Button variant="colored" className="ml-12c">Подписаться</Button>
      </div>
      <CustomSection title="FAQ">
        {FAQ_TEXT.map(({ answer, text }) => <FAQCard key={answer} text={text} answer={answer}/> )}
      </CustomSection>
      <CustomSection title="Плавать здорово!" direction="row">
        <div className="flex w-full mt-8">
          {MOTIVATIONAL_TEXT.map(({title, text, icon}) => <IconCard2 className="mr-12c" icon={icon} key={title} text={text} title={title} /> )}
        </div>
      </CustomSection>
      <Button className="mr-6" onClick={() => false}>
          Часто задаваемые вопросы
      </Button>
      <Button className="mr-6" onClick={() => false}>
            Политика конфидициальности
      </Button>
    </main>
    </>
  );
}

