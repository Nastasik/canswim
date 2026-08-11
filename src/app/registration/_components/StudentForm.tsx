import { DISTANCE_OPTIONS, RANK_OPTIONS } from "../_constants";
import { type StudentEntry } from "../_types";

type StudentFormProps = {
  student: StudentEntry;
  minuteOptions: number[];
  onUpdateStudent: (
    studentId: string,
    field: "fullName" | "birthDate" | "rank",
    value: string
  ) => void;
  onUpdateDistance: (
    studentId: string,
    distanceId: string,
    field: "distance" | "entryTime",
    value: string
  ) => void;
  onAddDistance: (studentId: string) => void;
};

export function StudentForm({
  student,
  minuteOptions,
  onUpdateStudent,
  onUpdateDistance,
  onAddDistance,
}: StudentFormProps) {
  return (
    <fieldset className="space-y-5">
      <legend className="text-base font-medium sm:text-lg">Пловец</legend>

      <div className="space-y-4 py-3 sm:py-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-sm text-slate-700">Фамилия Имя Отчество</span>
            <input
              type="text"
              value={student.fullName}
              onChange={(e) =>
                onUpdateStudent(student.id, "fullName", e.target.value)
              }
              className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
              placeholder="Петров Иван Олегович"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-slate-700">Дата рождения</span>
            <input
              type="date"
              value={student.birthDate}
              onChange={(e) =>
                onUpdateStudent(student.id, "birthDate", e.target.value)
              }
              className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-slate-700">Разряд</span>
            <select
              value={student.rank}
              onChange={(e) =>
                onUpdateStudent(student.id, "rank", e.target.value)
              }
              className="rounded-lg border border-sky-200 bg-white px-3 py-2 pr-10 outline-none ring-sky-300 transition focus:ring-2"
            >
              <option value="">Выберите разряд</option>
              {RANK_OPTIONS.map((rank) => (
                <option key={rank} value={rank}>
                  {rank}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mb-6 mt-12 space-y-3">
          {student.distances.map((distance, distanceIndex) => (
            <div key={distance.id} className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="text-sm text-slate-700">
                  Дистанция {distanceIndex + 1}
                </span>
                <select
                  value={distance.distance}
                  onChange={(e) =>
                    onUpdateDistance(
                      student.id,
                      distance.id,
                      "distance",
                      e.target.value
                    )
                  }
                  className="rounded-lg border border-sky-200 bg-white px-3 py-2 pr-10 outline-none ring-sky-300 transition focus:ring-2"
                >
                  <option value="">Выберите дистанцию</option>
                  {DISTANCE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm text-slate-700">Заявочное время</span>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg">
                  <select
                    value={(distance.entryTime.split(":")[0] ?? "00").padStart(
                      2,
                      "0"
                    )}
                    onChange={(e) =>
                      onUpdateDistance(
                        student.id,
                        distance.id,
                        "entryTime",
                        `${e.target.value}:${(distance.entryTime.split(":")[1] ?? "00").padStart(2, "0")}`
                      )
                    }
                    className="rounded-lg border border-sky-200 bg-white px-2 py-2 pr-8 text-center outline-none ring-sky-300 focus:ring-2"
                  >
                    {minuteOptions.map((value) => (
                      <option
                        key={value}
                        value={String(value).padStart(2, "0")}
                      >
                        {String(value).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <span className="text-lg font-semibold text-sky-900">:</span>
                  <select
                    value={(distance.entryTime.split(":")[1] ?? "00").padStart(
                      2,
                      "0"
                    )}
                    onChange={(e) =>
                      onUpdateDistance(
                        student.id,
                        distance.id,
                        "entryTime",
                        `${(distance.entryTime.split(":")[0] ?? "00").padStart(2, "0")}:${e.target.value}`
                      )
                    }
                    className="rounded-lg border border-sky-200 bg-white px-2 py-2 pr-8 text-center outline-none ring-sky-300 focus:ring-2"
                  >
                    {minuteOptions.map((value) => (
                      <option
                        key={value}
                        value={String(value).padStart(2, "0")}
                      >
                        {String(value).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>
              </label>
            </div>
          ))}

          <button
            type="button"
            onClick={() => onAddDistance(student.id)}
            className="w-full rounded-lg border border-sky-300 bg-white px-3 py-2 text-sm font-medium text-sky-800 hover:bg-sky-100 sm:w-auto"
          >
            Добавить еще дистанцию
          </button>
        </div>
      </div>
    </fieldset>
  );
}
