import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const classId = searchParams.get("classId");
    const date = searchParams.get("date");

    const attendance = await prisma.attendance.findMany({
      where: {
        classId: classId ? Number(classId) : undefined,
        date: date ? new Date(date) : undefined,
      },
      include: {
        student: true,
        class: true,
      },
    });

    return NextResponse.json(attendance);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch attendance" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.studentId || !body.classId || !body.date || !body.status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const attendance = await prisma.attendance.upsert({
      where: {
        studentId_date: {
          studentId: Number(body.studentId),
          date: new Date(body.date), 
        },
      },
      update: {
        status: body.status,
      },
      create: {
        studentId: Number(body.studentId),
        classId: Number(body.classId),
        date: new Date(body.date),
        status: body.status,
      },
    });

    return NextResponse.json(attendance, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save attendance" },
      { status: 500 }
    );
  }
}

