-- Migration 4: stock movements
CREATE TABLE stock_movements (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	part_id INTEGER NOT NULL, 
	warehouse VARCHAR(20) NOT NULL, 
	delta INTEGER NOT NULL, 
	reason VARCHAR(40) NOT NULL, 
	reference VARCHAR(40), 
	created_at DATETIME NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(part_id) REFERENCES parts (id)
);
