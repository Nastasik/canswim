import { formatPhoneRu, isEmailValid, isPhoneValid } from "../_utils";
import { type RepresentativeEntry } from "../_types";

type RepresentativeFormProps = {
  representative: RepresentativeEntry;
  onUpdate: (
    representativeId: string,
    field: "fullName" | "email" | "phone" | "school",
    value: string
  ) => void;
};

export function RepresentativeForm({
  representative,
  onUpdate,
}: RepresentativeFormProps) {
  const emailInvalid = Boolean(
    representative.email.trim() && !isEmailValid(representative.email)
  );
  const phoneInvalid = Boolean(
    representative.phone.trim() && !isPhoneValid(representative.phone)
  );

  return (
    <fieldset className="space-y-4">
      <legend className="text-base font-medium sm:text-lg">
        Представитель
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 sm:col-span-2">
          <span className="text-sm text-slate-700">Фамилия Имя Отчество</span>
          <input
            type="text"
            value={representative.fullName}
            onChange={(e) =>
              onUpdate(representative.id, "fullName", e.target.value)
            }
            className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
            placeholder="Иванова Анна Сергеевна"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-700">Почта</span>
          <input
            type="email"
            value={representative.email}
            onChange={(e) =>
              onUpdate(representative.id, "email", e.target.value)
            }
            className={[
              "rounded-lg bg-white px-3 py-2 outline-none transition focus:ring-2",
              emailInvalid
                ? "border border-red-400 ring-red-200 focus:ring-red-300"
                : "border border-sky-200 ring-sky-300",
            ].join(" ")}
            placeholder="name@email.com"
          />
          {emailInvalid && (
            <span className="text-xs text-red-600">
              Введите корректный email (например, name@email.com)
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-700">Телефон</span>
          <input
            type="tel"
            value={representative.phone}
            onChange={(e) =>
              onUpdate(
                representative.id,
                "phone",
                formatPhoneRu(e.target.value)
              )
            }
            className={[
              "rounded-lg bg-white px-3 py-2 outline-none transition focus:ring-2",
              phoneInvalid
                ? "border border-red-400 ring-red-200 focus:ring-red-300"
                : "border border-sky-200 ring-sky-300",
            ].join(" ")}
            placeholder="+7 (900) 000-00-00"
          />
          {phoneInvalid && (
            <span className="text-xs text-red-600">
              Введите корректный номер телефона в формате +7 (900) 000-00-00
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1 sm:col-span-2">
          <span className="text-sm text-slate-700">Школа</span>
          <input
            type="text"
            value={representative.school}
            onChange={(e) =>
              onUpdate(representative.id, "school", e.target.value)
            }
            list="school-options"
            className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
            placeholder="Название школы"
          />
          <datalist id="school-options">
            <option value="spn" />
          </datalist>
        </label>
      </div>
    </fieldset>
  );
}
