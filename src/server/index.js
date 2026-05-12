import express from 'express';
import routes from '../routes/index.js';
import ErrorHandler from '../middlewares/error.js'
const app = express()
app.use(cors("https://localhost:8080"))
app.use(express.json())
app.use(routes);
app.use(ErrorHandler)
export default app;