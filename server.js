import 'dotenv/config';
import app from './src/app.js';
import { sequelize } from './src/models/index.js';

const PORT = process.env.PORT || 3008;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida correctamente.');

    await sequelize.sync({ alter: true });
    console.log('✅ Modelos sincronizados (tablas users y books listas).');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor SeedLibra escuchando en http://localhost:${PORT}`);
      console.log(`👉 Prueba: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
};

startServer();