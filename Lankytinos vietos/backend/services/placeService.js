const placeRepository = require("../repositories/placeRepository");
const cityRepository = require("../repositories/cityRepository");
const AppError = require("../utils/AppError");

async function getAllPlaces(filters) {
  return await placeRepository.getAllPlaces(filters);
}

async function getPlaceById(id) {
  const place = await placeRepository.getPlaceById(id);

  if (!place) {
    throw new AppError("Place not found", 404);
  }

  return place;
}

async function createPlace(placeData) {
  const { city_id } = placeData;

  const city = await cityRepository.getCityById(city_id);

  if (!city) {
    throw new AppError("City not found", 404);
  }

  return await placeRepository.createPlace(placeData);
}

async function updatePlace(id, placeData) {
  const existingPlace = await placeRepository.getPlaceById(id);

  if (!existingPlace) {
    throw new AppError("Place not found", 404);
  }

  const updatedPlaceData = {
    name: existingPlace.name,
    type: existingPlace.type,
    description: existingPlace.description,
    image_url: existingPlace.image_url,
    address: existingPlace.address,
    rating: existingPlace.rating,
    is_free: existingPlace.is_free,
    city_id: existingPlace.city_id,
    ...placeData,
  };

  const { city_id } = updatedPlaceData;

  const city = await cityRepository.getCityById(city_id);

  if (!city) {
    throw new AppError("City not found", 404);
  }

  return await placeRepository.updatePlace(id, updatedPlaceData);
}

async function deletePlace(id) {
  const place = await placeRepository.deletePlace(id);

  if (!place) {
    throw new AppError("Place not found", 404);
  }

  return place;
}

module.exports = {
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
};
