-- Migration 1: suppliers and parts
CREATE TABLE suppliers (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	code VARCHAR(20) NOT NULL, 
	name VARCHAR(200) NOT NULL, 
	lead_time_days INTEGER NOT NULL, 
	active BOOL NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE (code)
);
CREATE TABLE parts (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	sku VARCHAR(40) NOT NULL, 
	description VARCHAR(300) NOT NULL, 
	category VARCHAR(40) NOT NULL, 
	unit VARCHAR(10) NOT NULL, 
	supplier_id INTEGER, 
	cost_price NUMERIC(12, 4) NOT NULL, 
	markup_percent INTEGER, 
	reorder_threshold INTEGER, 
	discontinued BOOL NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(supplier_id) REFERENCES suppliers (id)
);
