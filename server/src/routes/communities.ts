import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole, AuthReq } from "../middleware/auth";

const router = Router();

router.get("/", requireAuth, async (_req, res) => {
  const communities = await prisma.community.findMany({
    orderBy: [{ type: "asc" }, { name: "asc" }],
    include: { _count: { select: { posts: true, events: true } } },
  });
  res.json(communities);
});

router.get("/:slug", requireAuth, async (req, res) => {
  const community = await prisma.community.findUnique({
    where: { slug: req.params.slug },
    include: {
      posts: {
        orderBy: { createdAt: "desc" },
        take: 50,
        include: { author: { select: { id: true, firstName: true, lastName: true } } },
      },
      events: {
        where: { startsAt: { gte: new Date() } },
        orderBy: { startsAt: "asc" },
        include: { _count: { select: { attendees: true } } },
      },
    },
  });
  if (!community) return res.status(404).json({ error: "Not found" });
  res.json(community);
});

router.post("/:slug/posts", requireAuth, async (req: AuthReq, res) => {
  const parsed = z.object({
    body: z.string().min(1).max(2000),
    imageUrl: z.string().optional(),
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });

  const community = await prisma.community.findUnique({ where: { slug: req.params.slug } });
  if (!community) return res.status(404).json({ error: "Not found" });

  const post = await prisma.post.create({
    data: {
      communityId: community.id,
      authorId: req.user!.userId,
      body: parsed.data.body,
      imageUrl: parsed.data.imageUrl,
    },
    include: { author: { select: { id: true, firstName: true, lastName: true } } },
  });
  res.json(post);
});

router.post("/events/:id/rsvp", requireAuth, async (req: AuthReq, res) => {
  const existing = await prisma.eventAttendee.findUnique({
    where: { eventId_userId: { eventId: req.params.id, userId: req.user!.userId } },
  });
  if (existing) return res.json({ alreadyAttending: true });

  const attendee = await prisma.eventAttendee.create({
    data: { eventId: req.params.id, userId: req.user!.userId },
  });
  res.json(attendee);
});

export default router;