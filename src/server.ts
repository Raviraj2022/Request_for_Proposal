import express, { Request, Response } from 'express';
import app from "./app.js";
// const app = express();
const PORT = process.env.PORT || 3000;

// app.get('/', (req: Request, res: Response) => {
//   res.send('TypeScript with Express! Hello World!');
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
