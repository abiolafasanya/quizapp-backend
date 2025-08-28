BEGIN;

-- 1) Cradle of humankind
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('Which continent is known as the "cradle of humankind"?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Asia', false),
  ('Africa', true),
  ('Europe', false),
  ('South America', false)
) AS v(text, "isCorrect") ON TRUE;

-- 2) Nigeria''s national anthem composer
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('Who composed Nigeria''s national anthem?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Chinua Achebe', false),
  ('Benedict Odiase', true),
  ('Wole Soyinka', false),
  ('Flora Shaw', false)
) AS v(text, "isCorrect") ON TRUE;

-- 3) Capital of Australia
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('What is the capital of Australia?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Sydney', false),
  ('Melbourne', false),
  ('Canberra', true),
  ('Perth', false)
) AS v(text, "isCorrect") ON TRUE;

-- 4) Not a renewable energy source
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('Which of the following is NOT a renewable energy source?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Solar power', false),
  ('Wind energy', false),
  ('Coal', true),
  ('Hydropower', false)
) AS v(text, "isCorrect") ON TRUE;

-- 5) United Nations founding year
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('In which year was the United Nations founded?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('1919', false),
  ('1945', true),
  ('1950', false),
  ('1965', false)
) AS v(text, "isCorrect") ON TRUE;

-- 6) Largest planet
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('Which planet is the largest in our solar system?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Earth', false),
  ('Jupiter', true),
  ('Saturn', false),
  ('Neptune', false)
) AS v(text, "isCorrect") ON TRUE;

-- 7) Chemical symbol for gold
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('What is the chemical symbol for gold?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Ag', false),
  ('Au', true),
  ('Gd', false),
  ('Pt', false)
) AS v(text, "isCorrect") ON TRUE;

-- 8) Author of "Things Fall Apart"
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('Who wrote "Things Fall Apart"?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Chinua Achebe', true),
  ('Ngũgĩ wa Thiong''o', false),
  ('Wole Soyinka', false),
  ('Ayi Kwei Armah', false)
) AS v(text, "isCorrect") ON TRUE;

-- 9) Longest river
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('What is the longest river in the world?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('Amazon', false),
  ('Nile', true),
  ('Yangtze', false),
  ('Mississippi', false)
) AS v(text, "isCorrect") ON TRUE;

-- 10) Nigeria independence year
WITH ins AS (
  INSERT INTO questions (text, "createdAt", "updatedAt")
  VALUES ('In what year did Nigeria gain independence?', NOW(), NOW())
  RETURNING id
)
INSERT INTO question_options ("questionId", text, "isCorrect", "createdAt", "updatedAt")
SELECT id, v.text, v."isCorrect", NOW(), NOW()
FROM ins
JOIN (VALUES
  ('1957', false),
  ('1960', true),
  ('1963', false),
  ('1970', false)
) AS v(text, "isCorrect") ON TRUE;

COMMIT;
