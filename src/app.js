import express from 'express';
import { errorHandler } from './core/errors/errorHandler.js';

const app = express();

app.use(express.json());

app.get('/ping', (req, res) => {
    res.status(200).json({ message: 'pong' });
})

app.use(errorHandler);

export default app;