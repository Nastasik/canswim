const express = require("express");
const app = express();
const port = 5000;

const DATA = [
  {
    id: "u1",
    place: "Химки CК Родина",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
  {
    id: "u2",
    place: "Химки CК Родина",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
  {
    id: "u3",
    place: "Химки CК Родина",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
];

app.use(express.json());

// Пример GET-запроса
app.get("/competitions", (req, res) => {
  res.json(DATA);
});

// Пример POST-запроса
app.get("/api/login", (req, res) => {
  res.json({ status: "success", token: "mock-token-123" });
});

app.post("/competition", (req, res) => {
  const receivedData = req.body; // Данные из запроса

  console.log("Полученные данные:", receivedData);

  DATA.push({
    ...receivedData,
    status: "active",
    id: Math.floor(Math.random() * 100000) + 1,
  });
  // Возвращаем статус 201 (Created) и объект с подтверждением
  res.status(201).json({
    success: true,
    message: "Данные успешно получены!",
    data: DATA,
  });
});

app.listen(port, () => {
  console.log(`Mock сервер запущен на http://localhost:${port}`);
});
