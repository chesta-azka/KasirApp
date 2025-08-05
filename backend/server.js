require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rute utama untuk mengecek apakah server berjalan
app.get('/', (req, res) => {
  res.json({ message: 'Selamat datang di server kasir!' });
});

// Mengimpor dan menggunakan rute untuk otentikasi
const authRoutes = require('./src/api/auth.routes');
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}.`);
});