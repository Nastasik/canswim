const express = require('express')
//адаптер для postgres
// const {PrismaPg} = require('@prisma/adapter-pg')
const { PrismaLibSql } = require('@prisma/adapter-libsql')
const { PrismaClient } = require('./prisma/generated/prisma/client.js')

const app = express()

const connectionString = `${process.env.DATABASE_URL}`;

//адаптер для postgres
// const connectionString = `${process.env.DATABASE_URL}`;
// const adapter = new PrismaPg({ connectionString });

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL ?? "file:./prisma/mock-data.db",
});
const mockDbPath = './prisma/mock-data.db';

const prisma = new PrismaClient({ adapter })

app.use(express.json())

app.use((req: any, res: any, next: any) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  next()
})

app.get('/api/users', async (req: any, res: any) => {
  const users = await prisma.user.findMany()
  res.json(users)
})

app.post('/api/users', async (req: any, res: any) => {
console.log(req.body, 'res')
  const { name, email } = req.body
  const user = await prisma.user.create({
    data: { name, email },
  })
  res.json(user)
})

app.listen(5000, () => {
  console.log('Сервер успешно запущен на порту 5000');
})