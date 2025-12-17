
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const reservationRoutes = require('./routes/reservation.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/reservations', reservationRoutes);

app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'));
