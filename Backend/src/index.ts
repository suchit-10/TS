import express = require("express");
import cors = require("cors");
import mongoose = require("mongoose");
import { loadEnv } from './config/env';
import apiRouter from './routes';

loadEnv();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/api/v1', apiRouter);

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ API running on http://localhost:${PORT}`);
      console.log('✅ Mongo connected');
    });
  })
  .catch((err) => {
    console.error('❌ Mongo connection error:', err);
    process.exit(1);
  });
