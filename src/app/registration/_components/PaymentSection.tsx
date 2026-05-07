type PaymentSectionProps = {
  amount: number;
  isFormValid: boolean;
};

export function PaymentSection({ amount, isFormValid }: PaymentSectionProps) {
  return (
    <div className="space-y-3 pt-6 text-center">
      <button
        type="button"
        disabled={!isFormValid}
        className="mx-auto block w-full rounded-lg bg-amber-300 px-5 py-2.5 font-medium text-amber-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        Оплатить
      </button>
      <p className="text-slate-600">Сумма к оплате: {amount} руб.</p>
    </div>
  );
}
