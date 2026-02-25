import express from 'express';
import propertyRoutes from './routes/property.routes';
import leadRoutes from './routes/lead.routes';
import { errorHandler } from './middlewares/error.middleware';
import cors from 'cors';

const allowedOrigins = [
  "http://localhost:5173", // desarrollo local si usas Vite
  "https://front-end-inmobiliario.netlify.app/" // reemplaza con tu URL real
];

const app = express();

app.use(express.json());

app.use(cors({
  origin: function(origin, callback) {
    // permitir requests sin origen (por ejemplo, Postman)
    if(!origin) return callback(null, true);
    if(allowedOrigins.indexOf(origin) === -1){
      const msg = 'El CORS policy bloqueó tu request.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true
}));

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Routes
app.use('/properties', propertyRoutes);
app.use('/leads', leadRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use(errorHandler);

export default app;
