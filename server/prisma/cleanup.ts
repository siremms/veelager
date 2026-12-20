/// <reference types="node" />

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Cleaning up seed data…");

  // Order matters — delete children before parents to satisfy constraints
  await prisma.application.deleteMany({});
  await prisma.lease.deleteMany({});
  await prisma.payment.deleteMany({});
  await prisma.room.deleteMany({});
  await prisma.unit.deleteMany({});
  await prisma.property.deleteMany({});
  await prisma.neighborhood.deleteMany({});
  await prisma.city.deleteMany({});
  await prisma.eventAttendee.deleteMany({});
  await prisma.event.deleteMany({});

  console.log("✅ Wiped: applications, leases, payments, rooms, units, properties, neighborhoods, cities, events");
  console.log("👍 Kept: users, profiles, communities, posts, chat threads/messages, admin");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());