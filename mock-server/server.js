const express = require("express");
const cors = require("cors");
const app = express();
const port = 5000;
// app.set('view cache', false); // сброс кеша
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
  {
    id: "u4",
    place: "Химки CК Родин2а",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
  {
    id: "u5",
    place: "Химки CК Родина2",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
  {
    id: "u6",
    place: "Химки CК Родина2",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
];

app.use(express.json());
app.use(cors());

// Пример GET-запроса
app.get("/competitions", (req, res) => {
  // console.log(DATA)
  const page = req.query.page;
  const offset = 3;
  const rows = DATA.slice(page * offset, page * offset + offset);
  const total = DATA.length;
  res.json({ rows, total });
});

// Пример POST-запроса
// app.get("/api/login", (req, res) => {
//   res.json({ status: "success", token: "mock-token-123" });
// });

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
