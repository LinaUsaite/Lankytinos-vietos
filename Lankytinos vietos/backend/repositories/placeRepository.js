const sql = require("../db");

async function getAllPlaces(filters = {}) {
  const cityId = filters.city_id ?? null;
  const city = filters.city ?? null;
  const type = filters.type ?? null;
  const isFree = filters.is_free ?? null;
  const ratingMin = filters.rating_min ?? null;
  const ratingMax = filters.rating_max ?? null;
  const search = filters.search ? `%${filters.search}%` : null;

  return await sql`
    SELECT
      places.*,
      cities.name AS city_name
    FROM places
    JOIN cities
      ON places.city_id = cities.id
    WHERE (${cityId}::int IS NULL OR places.city_id = ${cityId})
      AND (${city}::text IS NULL OR LOWER(cities.name) = LOWER(${city}))
      AND (${type}::text IS NULL OR LOWER(places.type) = LOWER(${type}))
      AND (${isFree}::boolean IS NULL OR places.is_free = ${isFree})
      AND (${ratingMin}::numeric IS NULL OR places.rating >= ${ratingMin})
      AND (${ratingMax}::numeric IS NULL OR places.rating <= ${ratingMax})
      AND (${search}::text IS NULL OR places.name ILIKE ${search})
    ORDER BY places.id ASC
  `;
}

async function getPlaceById(id) {
  const [place] = await sql`
    SELECT
      places.*,
      cities.name AS city_name
    FROM places
    JOIN cities
      ON places.city_id = cities.id
    WHERE places.id = ${id}
  `;

  return place;
}

async function createPlace(placeData) {
  const {
    name,
    type,
    description,
    image_url,
    address,
    rating,
    is_free,
    city_id,
  } = placeData;

  const [place] = await sql`
    INSERT INTO places (
      name,
      type,
      description,
      image_url,
      address,
      rating,
      is_free,
      city_id
    )
    VALUES (
      ${name},
      ${type},
      ${description},
      ${image_url},
      ${address},
      ${rating},
      ${is_free},
      ${city_id}
    )
    RETURNING *
  `;

  return place;
}

async function updatePlace(id, placeData) {
  const {
    name,
    type,
    description,
    image_url,
    address,
    rating,
    is_free,
    city_id,
  } = placeData;

  const [place] = await sql`
    UPDATE places
    SET
      name = ${name},
      type = ${type},
      description = ${description},
      image_url = ${image_url},
      address = ${address},
      rating = ${rating},
      is_free = ${is_free},
      city_id = ${city_id}
    WHERE id = ${id}
    RETURNING *
  `;

  return place;
}

async function deletePlace(id) {
  const [place] = await sql`
    DELETE FROM places
    WHERE id = ${id}
    RETURNING *
  `;

  return place;
}

module.exports = {
  getAllPlaces,
  getPlaceById,
  createPlace, 
  updatePlace,
  deletePlace,
};
