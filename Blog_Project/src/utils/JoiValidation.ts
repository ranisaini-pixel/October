import { profile } from "console";
import * as Joi from "joi";
import { title } from "process";

export const signupUserValidation = Joi.object({
  firstName: Joi.string().trim().required().messages({
    "string.empty": "First Name is required",
  }),
  lastName: Joi.string().trim().required().messages({
    "string.empty": "Last Name is required",
  }),
  username: Joi.string().trim().required().messages({
    "string.empty": "username is required",
  }),
  gender: Joi.string().trim().required().valid("0", "1", "2").messages({
    "string.empty": "Gender is required",
  }),
  role: Joi.string().valid("1").trim().messages({
    "string.empty": " Role is required",
  }),
  email: Joi.string()
    .email({ tlds: { allow: ["com", "in"] } })
    .required(),
  password: Joi.string()
    .min(8)
    .max(15)
    .pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,15}$/,
      "password"
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be at most 15 characters long",
      "string.pattern.name":
        "Password must include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
    }),
  bio: Joi.string().min(10).max(60).trim().required().messages({
    "string.empty": "Bio is required",
  }),
  profile_picture: Joi.string(),
});

export const loginUserValidation = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: ["com", "in"] } })
    .required(),
  password: Joi.string().min(6).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters long",
  }),
});

export const sendOTPValidation = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: ["com", "in"] } })
    .required(),
});

export const OTPVerificationValidation = Joi.object({
  otp: Joi.string()
    .pattern(/^[0-9]+$/)
    .min(6)
    .max(6)
    .required()
    .messages({
      "string.empty": "OTP is required",
      "string.min": "OTP must be at least 6 characters long",
      "string.pattern.base":
        "OTP must only contain numbers (no special characters and characters).",
    }),
});

export const updateValidation = Joi.object({
  _id: Joi.string().hex().length(24).required().messages({
    "string.empty": "_id is required",
    "string.hex": "_id must be a valid hex string",
    "string.length": "_id must be 24 characters long",
  }),
});

export const updateUserValidation = Joi.object({
  title: Joi.string().trim().optional().messages({
    "string.empty": "title is required",
  }),

  content: Joi.string().trim().optional().messages({
    "string.empty": "content is required",
  }),
});

export const forgetPasswordValidation = Joi.object({
  password: Joi.string()
    .min(8)
    .max(15)
    .pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,15}$/,
      "password"
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be at most 15 characters long",
      "string.pattern.name":
        "Password must include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
    }),

  confirmPassword: Joi.string()
    .min(8)
    .max(15)
    .pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,15}$/,
      "password"
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be at most 15 characters long",
      "string.pattern.name":
        "Password must include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
    }),
});

export const changePasswordValidation = Joi.object({
  oldPassword: Joi.string()
    .min(8)
    .max(15)
    .pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,15}$/,
      "password"
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be at most 15 characters long",
      "string.pattern.name":
        "Password must include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
    }),
  currentPassword: Joi.string()
    .min(8)
    .max(15)
    .pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,15}$/,
      "password"
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be at most 15 characters long",
      "string.pattern.name":
        "Password must include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
    }),

  confirmPassword: Joi.string()
    .min(8)
    .max(15)
    .pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,15}$/,
      "password"
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be at most 15 characters long",
      "string.pattern.name":
        "Password must include at least 1 uppercase, 1 lowercase, 1 number, and 1 special character",
    }),
});

export const searchTearmValidation = Joi.object({
  searchTerm: Joi.string().trim().required().messages({
    "string.empty": "searchTearm is required",
  }),
  limit: Joi.number().min(1).max(100).optional(),
  page: Joi.number().min(1).max(100).required().messages({
    "string.empty": "Page is required",
  }),
});

export const deleteStudentValidation = Joi.object({
  _id: Joi.string().hex().length(24).required().messages({
    "string.empty": "_id is required",
    "string.hex": "_id must be a valid hex string",
    "string.length": "_id must be 24 characters long",
  }),
});

export const getByIdValidation = Joi.object({
  _id: Joi.string().hex().length(24).required().messages({
    "string.empty": "_id is required",
    "string.hex": "_id must be a valid hex string",
    "string.length": "_id must be 24 characters long",
  }),
});

export const createBlogValidation = Joi.object({
  title: Joi.string().trim().max(15).required().messages({
    "string.empty": "Title is required",
  }),
  content: Joi.string().trim().required().messages({
    "string.empty": "Content is required",
  }),
  author: Joi.string().hex().length(24).required().messages({
    "string.empty": "_id is required",
    "string.hex": "_id must be a valid hex string",
    "string.length": "_id must be 24 characters long",
  }),
});

export const updateBlogValidation = Joi.object({
  title: Joi.string().trim().max(15).optional().messages({
    "string.empty": "Title is required",
  }),
  content: Joi.string().trim().optional().messages({
    "string.empty": "Content is required",
  }),
  author: Joi.string().hex().length(24).optional().messages({
    "string.empty": "_id is required",
    "string.hex": "_id must be a valid hex string",
    "string.length": "_id must be 24 characters long",
  }),
});
