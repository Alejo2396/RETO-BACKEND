
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.create = async (userId, { computerId, date }) => {
  const exists = await prisma.reservation.findFirst({
    where: { date: new Date(date), OR: [{ userId }, { computerId }] }
  });
  if (exists) throw new Error('Reserva no permitida');
  return prisma.reservation.create({
    data: { userId, computerId, date: new Date(date) }
  });
};

exports.mine = async (userId) => {
  return prisma.reservation.findMany({
    where: { userId },
    include: { computer: true }
  });
};
