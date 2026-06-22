const cityService = require("../services/cityService");

async function getAllCities(req, res, next) {
  try {
    const cities = await cityService.getAllCities();
    res.json(cities);
  } catch (error) {
    next(error);
  }
}

async function getCityById(req, res, next) {
  try {
    const { id } = req.params;
    const city = await cityService.getCityById(id);
    res.json(city);
  } catch (error) {
    next(error);
  }
}

async function createCity(req, res, next) {
  try {
    const { name } = req.body;
    const city = await cityService.createCity(name);
    res.status(201).json(city);
  } catch (error) {
    next(error);
  }
}

async function updateCity(req, res, next) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const city = await cityService.updateCity(id, name);
    res.json(city);
  } catch (error) {
    next(error);
  }
}

async function deleteCity(req, res, next) {
  try {
    const { id } = req.params;
    const deletedCity = await cityService.deleteCity(id);
    res.status(200).json({
      message: "City deleted successfully",
      city: deletedCity,
     });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
};
