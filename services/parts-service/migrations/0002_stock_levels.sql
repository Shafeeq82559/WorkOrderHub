-- Migration 2: stock levels
CREATE TABLE stock_levels (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	part_id INTEGER NOT NULL, 
	warehouse VARCHAR(20) NOT NULL, 
	on_hand INTEGER NOT NULL, 
	reserved INTEGER NOT NULL, 
	updated_at DATETIME NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(part_id) REFERENCES parts (id)
);
