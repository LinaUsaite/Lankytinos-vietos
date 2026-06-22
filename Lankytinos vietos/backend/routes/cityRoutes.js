const express = require("express");
const cityController = require("../controllers/cityController");
const validate = require("../middleware/validate");
const {
  createCitySchema,
  updateCitySchema,
  cityIdSchema,
} = require("../validations/citySchemas");

const router = express.Router();

router.get("/", cityController.getAllCities);
router.get("/:id", validate(cityIdSchema), cityController.getCityById);
router.post("/", validate(createCitySchema), cityController.createCity);
router.patch("/:id", validate(updateCitySchema), cityController.updateCity);
router.delete("/:id", validate(cityIdSchema), cityController.deleteCity);

module.exports = router;
