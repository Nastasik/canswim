import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { useFormStore } from '../store/useFormStore';

// Имитация API-запроса
const createCompetitionApi = async (data: {
  place: string;
  age: string;
  date: string;
}) => {
  const response = await fetch("http://localhost:5000/competition", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Ошибка при создании");
  return response.json();
};

export const useCreateCompetition = () => {
  const queryClient = useQueryClient();
  //   const resetForm = useFormStore((state) => state.resetForm);

  return useMutation({
    mutationFn: createCompetitionApi,
    onSuccess: () => {
      // 2. Инвалидируем кэш списка дел, чтобы вызвать автоматический перезапрос
      // queryClient.invalidateQueries({ queryKey: ["competitionsPage"] });
    },
    onError: (error) => {
      alert(`Не удалось отправить форму: ${error.message}`);
    },
  });
};
