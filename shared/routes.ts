import { z } from "zod";
import { insertMessageSchema } from "./schema";

export const api = {
  messages: {
    create: {
      method: "POST" as const,
      path: "/api/messages" as const,
      input: insertMessageSchema,
      responses: {
        200: insertMessageSchema, 
        400: z.object({ message: z.string() }),
        500: z.object({ message: z.string() }),
      },
    },
  },
};
