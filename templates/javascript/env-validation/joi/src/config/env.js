import "dotenv/config";
import Joi from "joi";

const envSchema = Joi.object({
  PORT: Joi.number().default(3000).messages({
    "number.base": "PORT must be a valid number",
  }),
  BASE_URL: Joi.string().uri().default("http://localhost:3000").messages({
    "string.uri": "BASE_URL must be a valid url",
  }),
  NODE_ENV: Joi.string()
    .valid("development", "production", "testing")
    .default("development"),
});

function loadEnv() {
  const { error, value } = envSchema.validate(process.env, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
    convert: true,
  });

  if (error) {
    throw new Error(error.details.map((detail) => detail.message).join("\n"));
  }

  return value;
}

export const env = loadEnv();
