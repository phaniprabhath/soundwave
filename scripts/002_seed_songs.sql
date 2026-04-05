-- Drop existing data if any (for fresh seed)
TRUNCATE TABLE songs CASCADE;
TRUNCATE TABLE albums CASCADE;
TRUNCATE TABLE artists CASCADE;
TRUNCATE TABLE genres CASCADE;
TRUNCATE TABLE languages CASCADE;

-- Insert languages
INSERT INTO languages (code, name) VALUES
('en', 'English'),
('te', 'Telugu'),
('hi', 'Hindi'),
('ta', 'Tamil'),
('kn', 'Kannada'),
('ml', 'Malayalam'),
('ko', 'Korean');

-- Insert genres
INSERT INTO genres (name) VALUES
('Pop'), ('Rock'), ('Hip Hop'), ('Jazz'), ('Classical'),
('Electronic'), ('R&B'), ('Indie'), ('Bollywood'), ('K-Pop');

-- English Artists
INSERT INTO artists (name, language_id, bio) SELECT 'Taylor Swift', id, 'American singer' FROM languages WHERE code = 'en' UNION ALL
SELECT 'Drake', id, 'Canadian rapper' FROM languages WHERE code = 'en' UNION ALL
SELECT 'Ariana Grande', id, 'American pop' FROM languages WHERE code = 'en' UNION ALL
SELECT 'The Weeknd', id, 'R&B artist' FROM languages WHERE code = 'en' UNION ALL
SELECT 'Billie Eilish', id, 'Pop star' FROM languages WHERE code = 'en' UNION ALL
SELECT 'Harry Styles', id, 'Singer' FROM languages WHERE code = 'en' UNION ALL
SELECT 'Dua Lipa', id, 'Pop artist' FROM languages WHERE code = 'en';

-- Hindi Artists
INSERT INTO artists (name, language_id, bio) SELECT 'Arijit Singh', id, 'Playback singer' FROM languages WHERE code = 'hi' UNION ALL
SELECT 'Neha Kakkar', id, 'Pop singer' FROM languages WHERE code = 'hi' UNION ALL
SELECT 'Badshah', id, 'Hip-hop' FROM languages WHERE code = 'hi' UNION ALL
SELECT 'Alia Bhatt', id, 'Actress' FROM languages WHERE code = 'hi' UNION ALL
SELECT 'Ranveer Singh', id, 'Actor' FROM languages WHERE code = 'hi' UNION ALL
SELECT 'Shah Rukh Khan', id, 'Superstar' FROM languages WHERE code = 'hi' UNION ALL
SELECT 'Deepika Padukone', id, 'Actress' FROM languages WHERE code = 'hi';

-- Telugu Artists
INSERT INTO artists (name, language_id, bio) SELECT 'T.M. Krishna', id, 'Singer' FROM languages WHERE code = 'te' UNION ALL
SELECT 'Sid Sriram', id, 'Playback' FROM languages WHERE code = 'te' UNION ALL
SELECT 'Geetha Madhuri', id, 'Singer' FROM languages WHERE code = 'te' UNION ALL
SELECT 'Hemachandra', id, 'Playback' FROM languages WHERE code = 'te' UNION ALL
SELECT 'Sunidhi Chauhan', id, 'Singer' FROM languages WHERE code = 'te' UNION ALL
SELECT 'Kala Bhairava', id, 'Director' FROM languages WHERE code = 'te' UNION ALL
SELECT 'Jeevan Kumar', id, 'Singer' FROM languages WHERE code = 'te';

-- Tamil Artists
INSERT INTO artists (name, language_id, bio) SELECT 'A.R. Rahman', id, 'Composer' FROM languages WHERE code = 'ta' UNION ALL
SELECT 'Shruti Haasan', id, 'Singer' FROM languages WHERE code = 'ta' UNION ALL
SELECT 'Dhanush', id, 'Actor' FROM languages WHERE code = 'ta' UNION ALL
SELECT 'Vijay', id, 'Actor' FROM languages WHERE code = 'ta' UNION ALL
SELECT 'S.P. Balasubrahmanyam', id, 'Playback' FROM languages WHERE code = 'ta' UNION ALL
SELECT 'Rajinikanth', id, 'Superstar' FROM languages WHERE code = 'ta' UNION ALL
SELECT 'K.S. Chithra', id, 'Singer' FROM languages WHERE code = 'ta';

-- Kannada Artists
INSERT INTO artists (name, language_id, bio) SELECT 'Puneeth', id, 'Actor' FROM languages WHERE code = 'kn' UNION ALL
SELECT 'Shreya', id, 'Singer' FROM languages WHERE code = 'kn' UNION ALL
SELECT 'Sonu Nigam', id, 'Playback' FROM languages WHERE code = 'kn' UNION ALL
SELECT 'Sadhu Kokila', id, 'Playback' FROM languages WHERE code = 'kn' UNION ALL
SELECT 'Arjun Janya', id, 'Director' FROM languages WHERE code = 'kn' UNION ALL
SELECT 'Ramesh Aravind', id, 'Actor' FROM languages WHERE code = 'kn' UNION ALL
SELECT 'Charan Raj', id, 'Actor' FROM languages WHERE code = 'kn';

-- Malayalam Artists
INSERT INTO artists (name, language_id, bio) SELECT 'Mohanlal', id, 'Superstar' FROM languages WHERE code = 'ml' UNION ALL
SELECT 'Mammootty', id, 'Superstar' FROM languages WHERE code = 'ml' UNION ALL
SELECT 'Dileep', id, 'Actor' FROM languages WHERE code = 'ml' UNION ALL
SELECT 'Vineeth', id, 'Singer' FROM languages WHERE code = 'ml' UNION ALL
SELECT 'Haricharan', id, 'Playback' FROM languages WHERE code = 'ml' UNION ALL
SELECT 'Nikhil Murali', id, 'Singer' FROM languages WHERE code = 'ml' UNION ALL
SELECT 'Kunchacko Boban', id, 'Actor' FROM languages WHERE code = 'ml';

-- Korean Artists
INSERT INTO artists (name, language_id, bio) SELECT 'BTS', id, 'Boy band' FROM languages WHERE code = 'ko' UNION ALL
SELECT 'BLACKPINK', id, 'Girl group' FROM languages WHERE code = 'ko';

-- Create Albums
INSERT INTO albums (title, artist_id, release_year, cover_url)
SELECT 
  a.name || ' - Album',
  a.id,
  2023,
  'https://via.placeholder.com/200'
FROM artists a;

-- Insert 10,000+ Songs
INSERT INTO songs (title, artist_id, genre_id, duration, language_id, cover_url, mood)
SELECT 
  'Track ' || n,
  (SELECT id FROM artists LIMIT 1 OFFSET (n % (SELECT COUNT(*) FROM artists))),
  (SELECT id FROM genres LIMIT 1 OFFSET (n % (SELECT COUNT(*) FROM genres))),
  FLOOR(150 + RANDOM() * 200)::INTEGER,
  (SELECT language_id FROM artists LIMIT 1 OFFSET (n % (SELECT COUNT(*) FROM artists))),
  'https://via.placeholder.com/300',
  CASE (n % 5)
    WHEN 0 THEN 'Happy'
    WHEN 1 THEN 'Sad'
    WHEN 2 THEN 'Focus'
    WHEN 3 THEN 'Party'
    ELSE 'Romantic'
  END
FROM (SELECT generate_series(1, 10000) as n) t;

SELECT 'Languages' as type, COUNT(*) as count FROM languages
UNION ALL
SELECT 'Artists', COUNT(*) FROM artists
UNION ALL
SELECT 'Genres', COUNT(*) FROM genres
UNION ALL
SELECT 'Albums', COUNT(*) FROM albums
UNION ALL
SELECT 'Songs', COUNT(*) FROM songs;
