import express from 'express';
import dotenv from 'dotenv';

const app = express()
dotenv.config();

app.get('/', (req, res) => {
  console.log(process.env.JWT_SECRET, "process.env.JWT_SECRET");
  res.send('Hello Moazzam here Hi')
});

app.listen(3000, () =>{
  console.log("Server is runing on http://localhost:3000")
})