const { z } = require("zod");
const { idParamsSchema } = require("./commonSchemas");

const cityBodySchema = z.object({
  name: z
    .string({ error: "City name is required" })
    .trim()
    .min(1, "City name is required"),
});

const createCitySchema = z.object({
  body: cityBodySchema,
});

const updateCitySchema = z.object({
  params: idParamsSchema,
  body: cityBodySchema,
});

const cityIdSchema = z.object({
  params: idParamsSchema,
});

module.exports = {
  createCitySchema,
  updateCitySchema,
  cityIdSchema,
};
