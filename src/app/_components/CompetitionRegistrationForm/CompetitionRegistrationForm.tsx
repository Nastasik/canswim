import { Button } from "@/_components/Button";
import { Input } from "@/_components/Input";
import React, { memo } from "react";

type CompetitionRegFormProps = React.FormHTMLAttributes<HTMLFormElement> & {
  [key: string]: any;
};

export const CompetitionRegistrationForm = memo(
  ({
    place,
    date = 9,
    ageMin,
    ageMax,
    isPending,
    onSubmit,
    onChangePlace,
    onChangeDate,
    onChangeAgeMin,
    onChangeAgeMax,
  }: CompetitionRegFormProps) => {
    console.log("CompetitionRegistrationForm");
    return (
      <form className="border-none text-custom-blue w-full" onSubmit={onSubmit}>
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
        <div className="flex items-center justify-between">
          <span className="">Возраст участников: </span>
          <div className="flex justify-between">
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
);
