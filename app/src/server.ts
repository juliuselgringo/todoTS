import express, { Express, Request, Response } from 'express';
import path from 'path';
import cors from 'cors';
import todoRoutes from './routes/todoRoutes';

const app: Express = express();
const PORT: number = parseInt(process.env.PORT || '3000', 10);

// Middlewares
app.use(cors());
app.use(express.json());

// Servir les fichiers statiques (public/)
app.use(express.static(path.join(__dirname, '../public')));

// Routes API
app.use('/api', todoRoutes);

// Route API test
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'Serveur en ligne' });
});

// Route racine - sert index.html du dossier public
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});

export default app;
