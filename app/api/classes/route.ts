/**
 * @openapi
 * /api/classes:
 *   get:
 *     summary: Get all classes
 *     tags:
 *       - Classes
 *     responses:
 *       200:
 *         description: List of all classes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: number
 *                   name:
 *                     type: string
 *                   teacher:
 *                     type: string
 *                   description:
 *                     type: string
 *                   _count:
 *                     type: object
 *                     properties:
 *                       students:
 *                         type: number
 *       500:
 *         description: Failed to fetch classes
 */

/**
 * @openapi
 * /api/classes:
 *   post:
 *     summary: Create a new class
 *     tags:
 *       - Classes
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - teacher
 *             properties:
 *               name:
 *                 type: string
 *               teacher:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Class created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: number
 *                 name:
 *                   type: string
 *                 teacher:
 *                   type: string
 *                 description:
 *                   type: string
 *       400:
 *         description: Name and teacher required
 *       500:
 *         description: Failed to create class
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const classes = await prisma.class.findMany({
      include: {
        _count: {
          select: { students: true },
        },
      },
    });
    return NextResponse.json(classes);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch classes" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.teacher) {
      return NextResponse.json({ error: "Name and teacher required" }, { status: 400 });
    }

    const newClass = await prisma.class.create({
      data: {
        name: body.name,
        teacher: body.teacher,
        description: body.description || "",
        
      },
    });

    return NextResponse.json(newClass, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create class" }, { status: 500 });
  }
}
