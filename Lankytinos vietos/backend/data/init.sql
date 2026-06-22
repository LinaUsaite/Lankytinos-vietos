DROP TABLE IF EXISTS places;
DROP TABLE IF EXISTS cities;

CREATE TABLE cities (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE places (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  description TEXT,
  image_url TEXT,
  address TEXT,
  rating NUMERIC(2,1) CHECK (rating >= 1 AND rating <= 5),
  is_free BOOLEAN DEFAULT false,
  city_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE CASCADE
);

INSERT INTO cities (name)
VALUES
    ('Kaunas'),
    ('Vilnius'),
    ('Klaipėda'),
    ('Šiauliai'),
    ('Panevėžys');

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
VALUES
(
    'Kauno pilis',
    'Castle',
    'Historic castle in Kaunas old town',
    'https://upload.wikimedia.org/wikipedia/commons/f/ff/Kauno_pilis.jpg',
    'Pilies g. 17, Kaunas',
    5,
    TRUE,
    1
),
(
    'Laisvės alėja',
    'Street',
    'Popular pedestrian street in Kaunas',
    'https://upload.wikimedia.org/wikipedia/commons/5/54/Laisvonas_by_Augustas_Didzgalvis.jpg',
    'Laisvės alėja, Kaunas',
    4,
    TRUE,
    1
),
(
    'Gedimino pilies bokštas',
    'Museum',
    'One of the symbols of Vilnius',
    'https://upload.wikimedia.org/wikipedia/commons/9/9d/Gedimino_kalnas_120.jpg',
    'Arsenalo g. 5, Vilnius',
    5,
    FALSE,
    2
),
(
    'Katedros aikštė',
    'Square',
    'Famous square in Vilnius center',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Vilnius_Cathedral_Exterior_2%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/640px-Vilnius_Cathedral_Exterior_2%2C_Vilnius%2C_Lithuania_-_Diliff.jpg',
    'Katedros a., Vilnius',
    5,
    TRUE,
    2
),
(
    'Smiltynė',
    'Beach',
    'Beautiful seaside area near Klaipėda',
    'https://upload.wikimedia.org/wikipedia/commons/6/64/Smiltyne_fort.jpg',
    'Smiltynė, Klaipėda',
    5,
    TRUE,
    3
),
(
    'Delfinariumas',
    'Museum',
    'Marine animal exhibitions and shows',
    'https://humbo.s3.eu-north-1.amazonaws.com/place-photo/5fcf71be6822601ad204cda2/_a1WXBWGV5.jpeg',
    'Smiltynės g. 3, Klaipėda',
    4,
    FALSE,
    3
),
(
    'Geležinė lapė',
    'Sculpture',
    'Famous fox sculpture in Šiauliai',
    'https://www.visitsiauliai.lt/data/tourism_objects/large/nj_20171019_081354.jpg',
    'Talkšos ežeras, Šiauliai',
    4,
    TRUE,
    4
),
(
    'Saulės laikrodis',
    'Monument',
    'Popular monument in Šiauliai',
    'https://www.visitsiauliai.lt/data/editable_gallery/large/Sundial_Square.png',
    'Šiauliai',
    4,
    TRUE,
    4
),
(
    'Senvagė',
    'Park',
    'Relaxing park area in Panevėžys',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Recreational_area_near_Senvag%C4%97_Pond_and_Nev%C4%97%C5%BEis_in_Panev%C4%97%C5%BEys%2C_Lithuania.jpg/640px-Recreational_area_near_Senvag%C4%97_Pond_and_Nev%C4%97%C5%BEis_in_Panev%C4%97%C5%BEys%2C_Lithuania.jpg',
    'Panevėžys',
    4,
    TRUE,
    5
),
(
    'Kalnapilio arena',
    'Arena',
    'Sports and events arena',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Kalnapilio_Arena%2C_2023.jpg/640px-Kalnapilio_Arena%2C_2023.jpg',
    'Parko g. 12, Panevėžys',
    4,
    FALSE,
    5
);  
