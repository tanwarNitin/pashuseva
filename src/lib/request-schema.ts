import { z } from "zod";
import { validAnimalTypes, validProblems } from "@/db/schema/requests";

export const createRequestSchema = z
  .object({
    farmerId: z.string().uuid(),
    animalId: z.string().uuid().optional(),
    animalType: z.enum(validAnimalTypes).optional(),
    problem: z.enum(validProblems).optional(),
    kind: z.enum(["SOS", "ROUTINE"]),
    serviceCode: z.string().min(1),
    conditionSummary: z.string().max(1000).optional(),
    latitude: z.string(),
    longitude: z.string(),
    locationSource: z.string().default("GPS"),
    locationAccuracyM: z.string().optional(),
    locationDescription: z.string().optional(),
    scheduledFor: z.string().optional(),
    expiresAt: z.string(),
    clientRequestId: z.string(),
    idempotencyPayloadHash: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.kind === "SOS") {
      if (!data.animalType) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Animal type is required for SOS requests",
          path: ["animalType"],
        });
      }
      if (!data.problem) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Problem is required for SOS requests",
          path: ["problem"],
        });
      }
    } else {
      if (!data.conditionSummary || data.conditionSummary.trim().length < 10) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Condition summary must be at least 10 characters",
          path: ["conditionSummary"],
        });
      }
    }
  });

export type CreateRequestInput = z.infer<typeof createRequestSchema>;
