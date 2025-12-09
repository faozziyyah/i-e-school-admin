/**
 * @openapi
 * /api/students:
 *   get:
 *     summary: Get all students
 *     tags:
 *       - Students
 *     responses:
 *       200:
 *         description: List of all students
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
 *                   email:
 *                     type: string
 *                   classId:
 *                     type: number
 *       500:
 *         description: Failed to fetch students
 *
 *   post:
 *     summary: Create a new student
 *     tags:
 *       - Students
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - classId
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               classId:
 *                 type: number
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Failed to create student
 */


import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      include: {
        class: true,
        attendance: true,
      },
    });

    return NextResponse.json(students);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name) {
      return NextResponse.json(
        { error: "Student name is required" },
        { status: 400 }
      );
    }

    const newStudent = await prisma.student.create({
      data: {
        name: body.name,
        email: body.email || null,
        status: body.status || "Active",
        classId: body.classId ? Number(body.classId) : null,
      },
      include: {
        class: true, 
      },
    });

    return NextResponse.json(
      {
        id: newStudent.id,
        name: newStudent.name,
        email: newStudent.email,
        status: newStudent.status,
        classId: newStudent.classId,
        className: newStudent.class?.name || "",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create student" },
      { status: 500 }
    );
  }
}
