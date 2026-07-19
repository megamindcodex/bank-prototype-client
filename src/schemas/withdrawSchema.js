import { z } from 'zod'

export const withdrawSchema = z.object({
  amount: z.number({
    required_error: 'Amount is required',
    invalid_type_error: 'Amount is required',
  }).positive('Amount must be greater than 0'),
})
