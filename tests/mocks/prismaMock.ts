export const prisma = {
    
  class: {
    findMany: vi.fn().mockResolvedValue([
      { id: 1, name: "JSS 1", teacher: "Mr John" },
    ]),
  },

  student: {
    findMany: vi.fn().mockResolvedValue([]),
  },

  attendance: {
    findMany: vi.fn().mockResolvedValue([]),
  },

};
