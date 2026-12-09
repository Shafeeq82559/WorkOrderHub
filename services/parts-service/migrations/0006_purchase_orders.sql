-- Migration 6: purchase orders
CREATE TABLE purchase_orders (
	id INTEGER NOT NULL AUTO_INCREMENT, 
	supplier_id INTEGER NOT NULL, 
	part_id INTEGER NOT NULL, 
	quantity INTEGER NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	created_at DATETIME NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(supplier_id) REFERENCES suppliers (id), 
	FOREIGN KEY(part_id) REFERENCES parts (id)
);
