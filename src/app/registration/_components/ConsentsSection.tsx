import { type ConsentState } from "../_types";

type ConsentsSectionProps = {
  consents: ConsentState;
  onChange: (next: ConsentState) => void;
};

export function ConsentsSection({ consents, onChange }: ConsentsSectionProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-base font-medium sm:text-lg">
        Подтверждения
      </legend>
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={consents.regulation}
          onChange={(e) =>
            onChange({ ...consents, regulation: e.target.checked })
          }
          className="mt-0.5 h-5 w-5 accent-sky-500 sm:mt-1 sm:h-4 sm:w-4"
        />
        <span>Ознакомлена с регламентом</span>
      </label>

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={consents.policy}
          onChange={(e) => onChange({ ...consents, policy: e.target.checked })}
          className="mt-0.5 h-5 w-5 accent-sky-500 sm:mt-1 sm:h-4 sm:w-4"
        />
        <span>Ознакомлена с положением</span>
      </label>

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={consents.personalData}
          onChange={(e) =>
            onChange({ ...consents, personalData: e.target.checked })
          }
          className="mt-0.5 h-5 w-5 accent-sky-500 sm:mt-1 sm:h-4 sm:w-4"
        />
        <span>Согласие на обработку данных</span>
      </label>
    </fieldset>
  );
}
