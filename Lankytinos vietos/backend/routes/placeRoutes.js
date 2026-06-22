const express = require("express");
const placeController = require("../controllers/placeController");
const validate = require("../middleware/validate");
const {
  createPlaceSchema,
  updatePlaceSchema,
  placeIdSchema,
  placeFiltersSchema,
} = require("../validations/placeSchemas");

const router = express.Router();

router.get("/", validate(placeFiltersSchema), placeController.getAllPlaces);
router.get("/:id", validate(placeIdSchema), placeController.getPlaceById);
router.post("/", validate(createPlaceSchema), placeController.createPlace);
router.patch("/:id", validate(updatePlaceSchema), placeController.updatePlace);
router.delete("/:id", validate(placeIdSchema), placeController.deletePlace);

module.exports = router;
