import { z } from 'zod'

export const kycSchema = z.object({
  ssn: z.string().regex(/^\d{9}$/, 'Enter a valid 9-digit SSN.'),
  idType: z.string().min(1, 'Please select an ID type.'),
  idNumber: z.string().trim().min(1, 'ID number is required.'),
  dateOfBirth: z
    .object({
      month: z.number().nullable(),
      date: z.number().nullable(),
      year: z.number().nullable(),
    })
    .refine((value) => value.month != null && value.date != null && value.year != null, {
      message: 'Date of birth is required.',
    }),
  address: z.string().trim().min(1, 'Address is required.'),
  averageIncome: z.string().min(1, 'Please select an average income range.'),
  occupation: z.string().trim().min(1, 'Occupation is required.'),
})
