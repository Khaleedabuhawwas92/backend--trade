import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import { connectDB } from './db.js';
import { initSocket } from './socket.js';

import authRoutes from './routes/auth.js';
import ingestRoutesFactory from './routes/ingest.js';
import meRoutes from './routes/me.js';

const app = express();
app.use(cors());
app.use(express.json());

await connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
initSocket(io);

// Routes
app.use('/auth', authRoutes);
app.use('/ingest', ingestRoutesFactory(io));
app.use('/me', meRoutes);

const port = process.env.PORT || 7788;
server.listen(port, () => console.log(`[server] running on http://0.0.0.0:${port}`));
