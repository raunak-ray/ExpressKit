import "dotenv/config";
import Joi from "joi";

type Env = {
  PORT: number;
  BASE_URL: string;
  NODE_ENV: "development" | "production" | "testing";
};

const envSchema = Joi.object<Env>({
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

function loadEnv(): Env {
  const { error, value } = envSchema.validate(process.env, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
    convert: true,
  });

  if (error) {
    throw new Error(error.details.map((detail: Joi.ValidationErrorItem) => detail.message));
  }

  return value;
}

export const env = loadEnv();
