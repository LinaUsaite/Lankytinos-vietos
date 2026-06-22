const sql = require("../db");

async function getAllCities() {
  return await sql`
    SELECT * FROM cities
    ORDER BY id ASC
  `;
}

async function getCityById(id) {
  const [city] = await sql`
    SELECT * FROM cities
    WHERE id = ${id}
  `;

  return city;
}

async function createCity(name) {
  const [city] = await sql`
    INSERT INTO cities (name)
    VALUES (${name})
    RETURNING *
  `;

  return city;
}

async function updateCity(id, name) {
  const [city] = await sql`
    UPDATE cities
    SET name = ${name}
    WHERE id = ${id}
    RETURNING *
  `;

  return city;
}

async function deleteCity(id) {
  const [city] = await sql`
    DELETE FROM cities
    WHERE id = ${id}
    RETURNING *
  `;

  return city;
}

async function getCityByName(name) {
  const [city] = await sql`
    SELECT * FROM cities
    WHERE LOWER(name) = LOWER(${name})
  `;

  return city;
}

module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
  getCityByName,
};