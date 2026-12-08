import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';
import authRoutes from './routes/auth.routes.js';
import bookRoutes from './routes/book.routes.js';
import { notFound, errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'API de SeedLibra funcionando correctamente',
  });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

// Manejo de errores (siempre al final)
app.use(notFound);
app.use(errorHandler);

export default app;