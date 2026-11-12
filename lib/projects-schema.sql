CREATE TABLE IF NOT EXISTS projects (
  id           SERIAL        PRIMARY KEY,
  title        VARCHAR(255)  NOT NULL,
  description  TEXT          NOT NULL,
  type         VARCHAR(20)   NOT NULL CHECK (type IN ('opensource', 'school')),
  technologies TEXT[]        NOT NULL DEFAULT '{}',
  link         VARCHAR(500)
);

INSERT INTO projects (title, description, type, technologies, link)
SELECT
  'WDD430 Portfolio',
  'A portfolio built with the Next.js App Router, reusable components, and responsive styling.',
  'school',
  ARRAY['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  'https://github.com/Arom8-3-11/wdd430-portfolio'
WHERE NOT EXISTS (
  SELECT 1 FROM projects WHERE title = 'WDD430 Portfolio'
);

INSERT INTO projects (title, description, type, technologies, link)
SELECT
  'Galaci Studios',
  'A photography portfolio website featuring a multi-page presentation of creative work.',
  'opensource',
  ARRAY['HTML', 'CSS', 'JavaScript'],
  'https://github.com/Arom8-3-11/wdd231/tree/main/final'
WHERE NOT EXISTS (
  SELECT 1 FROM projects WHERE title = 'Galaci Studios'
);

INSERT INTO projects (title, description, type, technologies, link)
SELECT
  'Database Design Final Project',
  'An ER diagram and normalized schema for a library system.',
  'school',
  ARRAY['PostgreSQL', 'SQL'],
  NULL
WHERE NOT EXISTS (
  SELECT 1 FROM projects WHERE title = 'Database Design Final Project'
);
