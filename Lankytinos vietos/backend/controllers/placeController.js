const placeService = require("../services/placeService");

async function getAllPlaces(req, res, next) {
  try {
    const places = await placeService.getAllPlaces(req.query);
    res.json(places);
  } catch (error) {
    next(error);
  }
}

async function getPlaceById(req, res, next) {
  try {
    const { id } = req.params;
    const place = await placeService.getPlaceById(id);
    res.json(place);
  } catch (error) {
    next(error);
  }
}

async function createPlace(req, res, next) {
  try {
    const place = await placeService.createPlace(req.body);

    res.status(201).json({
      message: "Place created successfully",
      place,
    });
  } catch (error) {
    next(error);
  }
}

async function updatePlace(req, res, next) {
  try {
    const { id } = req.params;
    const place = await placeService.updatePlace(id, req.body);

    res.json({
      message: "Place updated successfully",
      place,
    });
  } catch (error) {
    next(error);
  }
}

async function deletePlace(req, res, next) {
  try {
    const { id } = req.params;
    const deletedPlace = await placeService.deletePlace(id);

    res.status(200).json({
      message: "Place deleted successfully",
      place: deletedPlace,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
};
