import express from 'express';
import { connectDB } from './config/dbConfig.mjs';
import superHeroRoutes from './routes/superHeroRoutes.mjs'

const app = express(); // Instancia de express

app.use(express.json()); // Parsear JSON

await connectDB(); // Conexion a DB

app.use('/api', superHeroRoutes); // Ruta
app.use((req, res)=>{res.status(404).send({mensaje: 'Ruta no encontrada'})}); // Ruta no encontrada

const PORT = process.env.PORT || 3000; // Puerto
app.listen(PORT, ()=>{console.log(`Servidor online: http://localhost:${PORT}/`);}); // Iniciar servidor