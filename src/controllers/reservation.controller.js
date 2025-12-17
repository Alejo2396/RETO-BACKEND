
const reservationService = require('../services/reservation.service');

exports.createReservation = async (req, res) => {
  try {
    const reservation = await reservationService.create(req.user.id, req.body);
    res.json(reservation);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.myReservations = async (req, res) => {
  const reservations = await reservationService.mine(req.user.id);
  res.json(reservations);
};
