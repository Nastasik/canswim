import { Button } from "@/_components/Button";
import { Input } from "@/_components/Input";
import React from "react";

type CompetitionRegFormProps = React.FormHTMLAttributes<HTMLFormElement> & {
  place: string;
  date: string;
  ageMin: string;
  ageMax: string;
  isPending: boolean;
  onSubmit: (e: any) => void;
  onChangePlace: (e: any) => void;
  onChangeDate: (e: any) => void;
  onChangeAgeMin: (e: any) => void;
  onChangeAgeMax: (e: any) => void;
  [key: string]: any;
};

export function CompetitionRegistrationForm({
  place,
  date = "9",
  ageMin,
  ageMax,
  isPending,
  onSubmit,
  onChangePlace,
  onChangeDate,
  onChangeAgeMin,
  onChangeAgeMax,
}: CompetitionRegFormProps) {
  console.log("CompetitionRegistrationForm");
  return (
    <form
      className="border-none text-custom-grey-dark w-full"
      onSubmit={onSubmit}
    >
      <Input
        label="Место проведения"
        placeholder="Place"
        onChange={onChangePlace}
        value={place}
      />
      <Input
        type="date"
        label="Дата проведения соревнования"
        placeholder="Date"
        onChange={onChangeDate}
        value={date}
      />
      <div className="flex flex-col items-start">
        <div className="w-full font-bold">Возраст участников: </div>
        <div className="flex font-bold bg-custom-grey-light rounded-lg justify-between px-4 py-1 my-2">
          <Input
            type="number"
            label="Минимальный"
            placeholder="5"
            onChange={onChangeAgeMin}
            value={ageMin}
          />
          <Input
            className="ml-6"
            type="number"
            label="Максимальный"
            placeholder="18"
            onChange={onChangeAgeMax}
            value={ageMax}
          />
        </div>
      </div>
      <Button type="submit" disabled={isPending} variant="orange">
        {isPending ? "Отправка" : "Отправить"}
      </Button>
    </form>
  );
}
