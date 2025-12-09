import request from "supertest";
import { GET } from "@/app/api/classes/route"

vi.mock("@/lib/db", async () => ({
  prisma: (await import("./mocks/prismaMock")).prisma,
}));

describe("GET /api/classes", () => {
  it("should return a list of classes", async () => {
    const req = new Request("http://localhost/api/classes");
    const res = await GET();

    expect(res.status).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });
});
