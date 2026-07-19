import { z } from 'zod'

export const verifyKycSchema = z
  .object({
    decision: z.string().min(1, 'Please select a decision.'),
    rejectionReason: z.string().trim().optional(),
  })
  .refine((data) => data.decision !== 'REJECTED' || data.rejectionReason?.length > 0, {
    message: 'Rejection reason is required when rejecting.',
    path: ['rejectionReason'],
  })
