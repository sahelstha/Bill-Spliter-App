import z from "zod";

export const formSubmitLogin = z.object({
  email: z.string().min(1, "Email is required").email("Email is invalid"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export const formSubmitRegister = z
  .object({
    first_name: z
      .string()
      .min(3, "Firstname atleast 3 letters")
      .max(20, "Firstname cannot be more than 20 character"),
    last_name: z
      .string()
      .min(3, "Lastname atleast 3 letters")
      .max(20, "Lastname cannot be more than 20 character"),

    email: z.email("Email is invalid").min(1, "Email is required"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must contain a lowercase letter")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/\d/, "Must contain a number")
      .regex(/[@$!%*?&]/, "Must contain a special character"),

    password2: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must contain a lowercase letter")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/\d/, "Must contain a number")
      .regex(/[@$!%*?&]/, "Must contain a special character"),
  })
  .refine((data) => data.password == data.password2, {
    message: "Password do not match",
    path: ["password2"],
  });

export const createGroupSchema = z.object({
  group_name: z
    .string()
    .min(2, "Group name must be at least 2 characters")
    .max(100, "Group name must be less than 100 characters"),

  description: z
    .string()
    .max(500, "Description is too lengthy it must be within 500 characters.")
    .optional(),
  group_photo: z.instanceof(FileList).optional(),
});

export const createSettlementSchema = z.object({
  paid_to: z.number({ error: "Select who you're paying" }),
  amount: z
    .number("Amount is required")
    .positive("Amount must be greater than 0"),
});

export const createExpenseSchema = z.object({
  description: z.string().min(1, "Description is required").max(300),
  amount: z
    .number("Amount is required")
    .positive("Amount must be greater than 0"),
  category: z.number({ error: "Select a category" }),
  paid_by: z.number({ error: "Select who paid" }),
  split_type: z.enum(["equal", "exact", "percentage"]),
});

export const changePasswordSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must contain a lowercase letter")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/\d/, "Must contain a number")
      .regex(/[@$!%*?&]/, "Must contain a special character"),
    password2: z.string(),
  })
  .refine((data) => data.password === data.password2, {
    message: "Passwords do not match",
    path: ["password2"],
  });
