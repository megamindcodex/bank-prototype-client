import { z } from 'zod'

export const personalInfoSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  firstName: z.string().min(1, 'First name is required'),
  middleName: z.string().min(1, 'Middle name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  gender: z.string().min(1, 'Please select a gender.'),
  age: z
    .number({ invalid_type_error: 'Enter a valid age (18–120).' })
    .int('Enter a valid age (18–120).')
    .min(18, 'Enter a valid age (18–120).')
    .max(120, 'Enter a valid age (18–120).'),
})

export const contactLocationSchema = z.object({
  phone: z.string().min(1, 'Phone number is required').regex(/^[\d\s()+-]{7,}$/, 'Enter a valid phone number.'),
  country: z.string().min(1, 'Please select a country.'),
  state: z.string().min(1, 'State is required.'),
})

export const employmentFinancialSchema = z.object({
  occupation: z.string().min(1, 'Job occupation is required.'),
  profession: z.string().min(1, 'Profession is required.'),
  ssn: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, "Enter a valid SSN (XXX-XX-XXXX)."),
  taxRefund: z.string().min(1, 'This field is required.'),
})

export const registrationSchema = personalInfoSchema
  .merge(contactLocationSchema)
  .merge(employmentFinancialSchema)
