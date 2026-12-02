const express = require('express');
const taskRoutes = require('./routes/tasks');
const logger = require('./middleware/logger');

const app = express();
const port = 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ message: 'Taskflow API çalışıyor!' });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Sayfa bulunamadı' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Sunucu hatası' });
});

app.listen(port, () => {
    console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});