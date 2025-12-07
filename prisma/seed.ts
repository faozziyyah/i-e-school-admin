//import { prisma } from "@/lib/db";
import { prisma } from "../lib/db.ts";

const mockClasses = [
  { name: "Mathematics 101", teacher: "Dr. Sarah Johnson", description: "Introduction to Algebra and Geometry" },
  { name: "English Literature", teacher: "Prof. Michael Brown", description: "Classic and Modern Literature" },
  { name: "Computer Science", teacher: "Dr. Emily Chen", description: "Programming Fundamentals" },
  { name: "Physics 201", teacher: "Dr. James Wilson", description: "Advanced Physics Concepts" },
];

const mockStudents = [
  { name: "Amina Hassan", email: "amina@example.com", status: "Active", className: "Mathematics 101" },
  { name: "Yusuf Ahmed", email: "yusuf@example.com", status: "Active", className: "Mathematics 101" },
  { name: "Fatima Ali", email: "fatima@example.com", status: "Active", className: "English Literature" },
  { name: "Omar Ibrahim", email: "omar@example.com", status: "Active", className: "Computer Science" },
];

async function main() {
  for (const cls of mockClasses) {
    await prisma.class.create({ data: cls });
  }

  for (const student of mockStudents) {
    const cls = await prisma.class.findFirst({ where: { name: student.className } });
    if (!cls) continue;
    await prisma.student.create({
      data: {
        name: student.name,
        email: student.email,
        status: student.status,
        classId: cls.id,
      },
    });
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => { await prisma.$disconnect() });
