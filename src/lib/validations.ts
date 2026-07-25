import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone"),
  subject: z.string().min(2, "Subject required"),
  message: z.string().min(10, "Message too short"),
  turnstileToken: z.string().optional(),
});

export const customJewellerySchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
  budget: z.string().min(1),
  metal: z.string().min(1),
  stone: z.string().min(1),
  occasion: z.string().min(1),
  description: z.string().min(20),
  appointmentRequested: z.boolean(),
});

export const appointmentSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(8),
  storeId: z.string().min(1),
  consultantId: z.string().optional(),
  type: z.enum(["store_visit", "video_consultation"]),
  date: z.string().min(1),
  time: z.string().min(1),
  notes: z.string().optional(),
});

export const checkoutSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(8),
  shipping: z.object({
    fullName: z.string().min(2),
    line1: z.string().min(3),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().min(4),
    country: z.string().min(2),
  }),
  billingSame: z.boolean(),
  giftWrap: z.boolean().optional(),
  giftMessage: z.string().optional(),
  paymentMethod: z.enum(["stripe", "razorpay", "apple_pay", "google_pay"]),
});

export const newsletterSchema = z.object({
  email: z.string().email(),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password required"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Please enter your name"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(8, "Enter a valid phone").optional().or(z.literal("")),
    password: z.string().min(8, "At least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ContactInput = z.infer<typeof contactSchema>;
export type CustomJewelleryInput = z.infer<typeof customJewellerySchema>;
export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
