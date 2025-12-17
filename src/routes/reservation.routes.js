
const router = require('express').Router();
const { createReservation, myReservations } = require('../controllers/reservation.controller');
const auth = require('../middleware/auth.middleware');

router.post('/', auth, createReservation);
router.get('/mine', auth, myReservations);

module.exports = router;
