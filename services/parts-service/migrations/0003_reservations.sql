-- Migration 3: reservations
CREATE TABLE reservations (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	part_id INTEGER NOT NULL, 
	warehouse VARCHAR(20) NOT NULL, 
	quantity INTEGER NOT NULL, 
	reference VARCHAR(40) NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	created_at DATETIME NOT NULL, 
	expires_on DATE, 
	PRIMARY KEY (id), 
	FOREIGN KEY(part_id) REFERENCES parts (id)
);
