CREATE TABLE moments (
	id INTEGER PRIMARY KEY,
	emoji INTEGER,
	content TEXT NOT NULL,
	published_at INTEGER NOT NULL,
	published_by INTEGER NOT NULL
);
CREATE INDEX moments_published ON moments (published_at DESC, id DESC);
CREATE TABLE moment_attachments (
	moment_id INTEGER NOT NULL REFERENCES moments(id) ON DELETE CASCADE,
	attachment_id INTEGER NOT NULL,
	position INTEGER NOT NULL CHECK (position >= 0),
	PRIMARY KEY (moment_id, position)
);
