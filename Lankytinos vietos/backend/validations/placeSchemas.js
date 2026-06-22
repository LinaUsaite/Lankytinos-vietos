const { z } = require("zod");
const { idParamsSchema } = require("./commonSchemas");

const requiredString = (message) =>
  z.string({ error: message }).trim().min(1, message);

const emptyStringToUndefined = (value) => (value === "" ? undefined : value);

const optionalQueryString = (message) =>
  z.preprocess(
    emptyStringToUndefined,
    z.string({ error: message }).trim().min(1, message).optional()
  );

const optionalQueryNumber = (message) =>
  z.preprocess(
    emptyStringToUndefined,
    z.coerce.number({ error: message }).optional()
  );

const optionalQueryBoolean = z.preprocess((value) => {
  if (value === "" || value === undefined) return undefined;
  if (value === "true" || value === true) return true;
  if (value === "false" || value === false) return false;
  return value;
}, z.boolean({ error: "Is free must be true or false" }).optional());

const placeFields = {
  name: requiredString("Place name is required"),
  type: requiredString("Place type is required"),
  description: requiredString("Description is required"),
  image_url: requiredString("Image URL is required").url("Image URL must be a valid URL"),
  address: requiredString("Address is required"),
  rating: z.coerce
    .number({ error: "Rating must be between 1 and 5" })
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
  is_free: z.boolean({ error: "Is free must be true or false" }),
  city_id: z.coerce
    .number({ error: "City is required" })
    .int("City is required")
    .positive("City is required"),
};

const placeBodySchema = z.object({
  ...placeFields,
  is_free: placeFields.is_free.optional().default(false),
});

const createPlaceSchema = z.object({
  body: placeBodySchema,
});

const updatePlaceSchema = z.object({
  params: idParamsSchema,
  body: z
    .object(placeFields)
    .partial()
    .refine((body) => Object.keys(body).length > 0, {
      message: "At least one field is required",
    }),
});

const placeIdSchema = z.object({
  params: idParamsSchema,
});

const placeFiltersSchema = z.object({
  query: z
    .object({
      city_id: z.preprocess(
        emptyStringToUndefined,
        z.coerce
          .number({ error: "City id must be a positive integer" })
          .int("City id must be a positive integer")
          .positive("City id must be a positive integer")
          .optional()
      ),
      city: optionalQueryString("City must not be empty"),
      type: optionalQueryString("Type must not be empty"),
      is_free: optionalQueryBoolean,
      rating_min: optionalQueryNumber("Minimum rating must be a number")
        .refine((value) => value === undefined || value >= 1, {
          message: "Minimum rating must be between 1 and 5",
        })
        .refine((value) => value === undefined || value <= 5, {
          message: "Minimum rating must be between 1 and 5",
        }),
      rating_max: optionalQueryNumber("Maximum rating must be a number")
        .refine((value) => value === undefined || value >= 1, {
          message: "Maximum rating must be between 1 and 5",
        })
        .refine((value) => value === undefined || value <= 5, {
          message: "Maximum rating must be between 1 and 5",
        }),
      search: optionalQueryString("Search must not be empty"),
    })
    .refine(
      (query) =>
        query.rating_min === undefined ||
        query.rating_max === undefined ||
        query.rating_min <= query.rating_max,
      {
        message: "Minimum rating cannot be greater than maximum rating",
      }
    ),
});

module.exports = {
  createPlaceSchema,
  updatePlaceSchema,
  placeIdSchema,
  placeFiltersSchema,
};
