import { Router } from "express";
import crypto from "crypto";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthReq } from "../middleware/auth";

const router = Router();

const PAYSTACK = process.env.PAYSTACK_SECRET_KEY || "";
const USE_PAYSTACK = PAYSTACK.startsWith("sk_");

router.post("/initiate", requireAuth, async (req: AuthReq, res) => {
  const { type, amount, leaseId } = req.body;
  const reference = `vlg_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`;

  const payment = await prisma.payment.create({
    data: {
      userId: req.user!.userId,
      leaseId,
      type,
      amount,
      reference,
      status: USE_PAYSTACK ? "PENDING" : "SUCCESS",
      paidAt: USE_PAYSTACK ? null : new Date(),
    },
  });

  if (!USE_PAYSTACK) return res.json({ payment, dev: true, authorizationUrl: null });

  const user = await prisma.user.findUnique({ where: { id: req.user!.userId } });
  const r = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${PAYSTACK}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: user!.email,
      amount: amount * 100,
      reference,
      callback_url: `${process.env.CLIENT_URL}/payments/verify`,
    }),
  });
  const data = await r.json();
  res.json({ payment, authorizationUrl: data.data?.authorization_url });
});

router.get("/verify/:ref", requireAuth, async (req, res) => {
  const payment = await prisma.payment.findUnique({ where: { reference: req.params.ref } });
  if (!payment) return res.status(404).json({ error: "Not found" });
  if (payment.status === "SUCCESS") return res.json(payment);
  if (!USE_PAYSTACK) return res.json(payment);

  const r = await fetch(`https://api.paystack.co/transaction/verify/${req.params.ref}`, {
    headers: { Authorization: `Bearer ${PAYSTACK}` },
  });
  const data = await r.json();
  if (data.data?.status === "success") {
    const updated = await prisma.payment.update({
      where: { id: payment.id },
      data: { status: "SUCCESS", paidAt: new Date() },
    });
    return res.json(updated);
  }
  res.json(payment);
});

router.get("/mine", requireAuth, async (req: AuthReq, res) => {
  const payments = await prisma.payment.findMany({
    where: { userId: req.user!.userId },
    include: { lease: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(payments);
});

export default router;