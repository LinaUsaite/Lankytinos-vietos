const AppError = require("../utils/AppError");
const cityRepository = require("../repositories/cityRepository");

async function getAllCities() {
  return await cityRepository.getAllCities();
}

async function getCityById(id) {
  const city = await cityRepository.getCityById(id);

  if (!city) {
    throw new AppError("City not found", 404);
  }

  return city;
}


async function createCity(name) {
  const existingCity = await cityRepository.getCityByName(name);

  if (existingCity) {
    throw new AppError("City already exists", 409);
 }

  return await cityRepository.createCity(name);
}


async function updateCity(id, name) {
  const city = await cityRepository.updateCity(id, name);

  if (!city) {
    throw new AppError("City not found", 404);
  }

  return city;
}

async function deleteCity(id) {
  const city = await cityRepository.deleteCity(id);

  if (!city) {
    throw new AppError("City not found", 404);
  }

  return city;
}

module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity
};
