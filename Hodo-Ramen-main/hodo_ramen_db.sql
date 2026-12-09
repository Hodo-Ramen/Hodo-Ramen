DROP DATABASE IF EXISTS hodo_ramen_db;
CREATE DATABASE hodo_ramen_db;
USE hodo_ramen_db;

CREATE TABLE CUSTOMER (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(11) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL DEFAULT 'hodo1234',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_customer_name CHECK (TRIM(full_name) <> ''),
    CONSTRAINT chk_customer_email CHECK (email LIKE '%_@_%._%'),
    CONSTRAINT chk_customer_phone CHECK (phone_number REGEXP '^09[0-9]{9}$')
);

CREATE TABLE MENU_ITEM (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(100) NOT NULL UNIQUE,
    category ENUM('Ramen', 'Rice Meal', 'Curry Rice', 'Snacks', 'Add Ons') NOT NULL,
    broth_base VARCHAR(50) DEFAULT NULL,
    price DECIMAL(8, 2) NOT NULL,
    is_available TINYINT(1) NOT NULL DEFAULT 1,
    CONSTRAINT chk_item_name CHECK (TRIM(item_name) <> ''),
    CONSTRAINT chk_item_price CHECK (price > 0),
    CONSTRAINT chk_item_avail CHECK (is_available IN (0, 1))
);

CREATE TABLE ORDERS (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_type ENUM('Dine-In', 'Pickup') NOT NULL,
    order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    order_status ENUM('Pending', 'Preparing', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Pending',
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id)
        REFERENCES CUSTOMER(customer_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT chk_order_total CHECK (total_amount >= 0)
);

CREATE TABLE ORDER_ITEM (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL,
    noodle_firmness ENUM('Soft', 'Regular', 'Firm', 'N/A') NOT NULL DEFAULT 'N/A',
    spice_level INT NOT NULL DEFAULT 1,
    subtotal DECIMAL(8, 2) NOT NULL,
    CONSTRAINT fk_orderitem_order FOREIGN KEY (order_id)
        REFERENCES ORDERS(order_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_orderitem_item FOREIGN KEY (item_id)
        REFERENCES MENU_ITEM(item_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT chk_orderitem_qty CHECK (quantity >= 1),
    CONSTRAINT chk_orderitem_spice CHECK (spice_level BETWEEN 1 AND 5),
    CONSTRAINT chk_orderitem_sub CHECK (subtotal > 0)
);

CREATE TABLE RESERVATION (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    party_size INT NOT NULL,
    status ENUM('Confirmed', 'Seated', 'Cancelled') NOT NULL DEFAULT 'Confirmed',
    special_notes VARCHAR(255) DEFAULT NULL,
    CONSTRAINT fk_reservation_customer FOREIGN KEY (customer_id)
        REFERENCES CUSTOMER(customer_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT chk_party_size CHECK (party_size BETWEEN 1 AND 10)
);

INSERT INTO CUSTOMER (full_name, email, phone_number, password) VALUES
('Miguel Reyes', 'miguel.reyes@gmail.com', '09171234567', 'hodo1234'),
('Bea Alonzo', 'bea.alonzo@gmail.com', '09189876543', 'hodo1234'),
('Carlo Mendoza', 'carlo.mendoza@yahoo.com', '09275551234', 'hodo1234');


INSERT INTO MENU_ITEM (item_name, category, broth_base, price, is_available) VALUES
('Tonkotsu (Bone Marrow)', 'Ramen', 'Pork Bone Marrow', 188.00, 1),
('Tantanmen', 'Ramen', 'Spicy Sesame', 188.00, 1),
('Tonkatsu Ramen', 'Ramen', 'Rich Tonkotsu', 178.00, 1),
('Tonkotsu Shoyu', 'Ramen', 'Soy Tonkotsu', 158.00, 1),
('Miso Ramen', 'Ramen', 'Savory Miso', 158.00, 1),
('Torigara', 'Ramen', 'Chicken Broth', 158.00, 1),
('Tonkatsu Rice Meal (Pork)', 'Rice Meal', NULL, 138.00, 1),
('Katsudon (Pork)', 'Rice Meal', NULL, 138.00, 1),
('Omu Rice (Pork)', 'Rice Meal', NULL, 128.00, 1),
('Misono (Beef)', 'Rice Meal', NULL, 178.00, 1),
('Gyudon (Beef)', 'Rice Meal', NULL, 178.00, 1),
('Karage (Chicken)', 'Rice Meal', NULL, 168.00, 1),
('Teriyaki (Chicken)', 'Rice Meal', NULL, 168.00, 1),
('Beef Curry', 'Curry Rice', NULL, 178.00, 1),
('Katsu Curry', 'Curry Rice', NULL, 158.00, 1),
('Curry Omu Rice', 'Curry Rice', NULL, 168.00, 1),
('Gyoza', 'Snacks', NULL, 98.00, 1),
('Okonomiyaki', 'Snacks', NULL, 138.00, 1),
('Yakisoba', 'Snacks', NULL, 128.00, 1),
('Chahan', 'Snacks', NULL, 98.00, 1),
('Extra Egg (Half)', 'Add Ons', NULL, 8.00, 1),
('Extra Egg (Whole)', 'Add Ons', NULL, 15.00, 1),
('Extra Rice', 'Add Ons', NULL, 20.00, 1),
('Japanese Mayo', 'Add Ons', NULL, 28.00, 1),
('Tonkatsu Sauce', 'Add Ons', NULL, 28.00, 1),
('Cabbage Salad', 'Add Ons', NULL, 68.00, 1);

INSERT INTO ORDERS (customer_id, order_type, order_status, total_amount) VALUES
(1, 'Dine-In', 'Completed', 286.00),
(2, 'Pickup', 'Preparing', 203.00),
(3, 'Dine-In', 'Pending', 158.00);

INSERT INTO ORDER_ITEM (order_id, item_id, quantity, noodle_firmness, spice_level, subtotal) VALUES
(1, 1, 1, 'Firm', 2, 188.00),
(1, 17, 1, 'N/A', 1, 98.00),
(2, 2, 1, 'Regular', 4, 188.00),
(2, 22, 1, 'N/A', 1, 15.00),
(3, 5, 1, 'Soft', 1, 158.00);

INSERT INTO RESERVATION (customer_id, reservation_date, reservation_time, party_size, status, special_notes) VALUES
(1, '2026-12-05', '18:30:00', 4, 'Confirmed', 'Near window'),
(2, '2026-12-06', '12:15:00', 2, 'Confirmed', 'No peanuts'),
(3, '2026-12-07', '19:00:00', 6, 'Confirmed', 'Birthday dinner');