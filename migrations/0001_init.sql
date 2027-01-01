CREATE TABLE moments (
	id INTEGER PRIMARY KEY,
	emoji INTEGER REFERENCES author_emojis(id),
	content TEXT NOT NULL,
	published_at INTEGER NOT NULL,
	published_by INTEGER NOT NULL REFERENCES authors(id)
);
CREATE TABLE articles (
	id INTEGER PRIMARY KEY,
	slug TEXT NOT NULL UNIQUE,
	title TEXT NOT NULL,
	description TEXT NOT NULL,
	content TEXT NOT NULL,
	language TEXT NOT NULL DEFAULT 'zh-Hans',
	published_at INTEGER NOT NULL,
	published_by INTEGER NOT NULL REFERENCES authors(id),
	updated_at INTEGER NOT NULL,
	feature_image_id INTEGER REFERENCES media(id) ON DELETE SET NULL
);
CREATE TABLE works (
	id INTEGER PRIMARY KEY,
	slug TEXT NOT NULL UNIQUE,
	name TEXT NOT NULL,
	description TEXT NOT NULL,
	released INTEGER NOT NULL DEFAULT 0 CHECK (released IN (0, 1)),
	suspended INTEGER NOT NULL DEFAULT 0 CHECK (suspended IN (0, 1)),
	url TEXT,
	feature_image_id INTEGER REFERENCES media(id) ON DELETE SET NULL,
	position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE authors (
	id INTEGER PRIMARY KEY,
	slug TEXT NOT NULL UNIQUE,
	name TEXT NOT NULL,
	avatar_id INTEGER NOT NULL REFERENCES media(id),
	bio TEXT
);
CREATE TABLE author_emojis (
	id INTEGER PRIMARY KEY,
	author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
	name TEXT NOT NULL,
	media_id INTEGER NOT NULL REFERENCES media(id),
	UNIQUE (author_id, name)
);

CREATE TABLE tags (
	id INTEGER PRIMARY KEY,
	name TEXT NOT NULL UNIQUE
);
CREATE TABLE media (
	id INTEGER PRIMARY KEY,
	url TEXT NOT NULL,
	mime_type TEXT NOT NULL,
	size INTEGER NOT NULL CHECK (size >= 0),
	name TEXT NOT NULL,
	width INTEGER CHECK (width > 0),
	height INTEGER CHECK (height > 0),
	CHECK ((width IS NULL) = (height IS NULL))
);

CREATE TABLE moment_attachments (
	moment_id INTEGER NOT NULL REFERENCES moments(id) ON DELETE CASCADE,
	media_id INTEGER NOT NULL REFERENCES media(id) ON DELETE CASCADE,
	position INTEGER NOT NULL CHECK (position >= 0),
	PRIMARY KEY (moment_id, position),
	UNIQUE (moment_id, media_id)
);
CREATE TABLE article_tags (
	article_id INTEGER NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
	tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
	position INTEGER NOT NULL CHECK (position >= 0),
	PRIMARY KEY (article_id, position),
	UNIQUE (article_id, tag_id)
);
CREATE TABLE article_attachments (
	article_id INTEGER NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
	media_id INTEGER NOT NULL REFERENCES media(id) ON DELETE CASCADE,
	position INTEGER NOT NULL CHECK (position >= 0),
	PRIMARY KEY (article_id, position),
	UNIQUE (article_id, media_id)
);

CREATE INDEX articles_published ON articles (published_at DESC, id DESC);
CREATE INDEX moments_published ON moments (published_at DESC, id DESC);
