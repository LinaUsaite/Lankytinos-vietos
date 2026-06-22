const { z } = require("zod");

const idParamsSchema = z.object({
  id: z.coerce
    .number({ error: "Id must be a positive integer" })
    .int("Id must be an integer")
    .positive("Id must be a positive integer"),
});

module.exports = {
  idParamsSchema,
};
