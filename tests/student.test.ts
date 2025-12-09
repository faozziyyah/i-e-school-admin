import request from "supertest";
import { GET } from "@/app/api/students/route"

vi.mock("@/lib/db", async () => ({
  prisma: (await import("./mocks/prismaMock")).prisma,
}));

describe("GET /api/students", () => {
  it("should return a list of students", async () => {
    const req = new Request("http://localhost/api/students");
    const res = await GET();

    expect(res.status).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });
});
