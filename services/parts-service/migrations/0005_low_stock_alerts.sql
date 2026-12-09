-- Migration 5: low stock alerts
CREATE TABLE low_stock_alerts (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	part_id INTEGER NOT NULL, 
	warehouse VARCHAR(20) NOT NULL, 
	level INTEGER NOT NULL, 
	threshold INTEGER NOT NULL, 
	raised_at DATETIME NOT NULL, 
	acknowledged BOOL NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(part_id) REFERENCES parts (id)
);
