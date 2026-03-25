"use server";

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createBooking(data: {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}) {
  try {
    const booking = await prisma.booking.create({
      data: {
        name: data.name,
        phone: data.phone,
        service: data.service,
        date: data.date,
        time: data.time,
      },
    });

    return { success: true, booking };
  } catch (error) {
    console.error("Booking creation failed:", error);
    return { success: false, error: "Failed to reserve your appointment." };
  }
}
