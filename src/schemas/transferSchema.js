import { z } from 'zod'

export const transferSchema = z.object({
  receiverAccountNumber: z.string().min(1, 'Receiver account number is required'),
  amount: z.number({
    required_error: 'Amount is required',
    invalid_type_error: 'Amount is required',
  }).positive('Amount must be greater than 0'),
  narration: z.string().optional(),
})
