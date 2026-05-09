CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL CHECK (role IN ('admin', 'kasir', 'operator', 'owner')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE outlets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(140) NOT NULL,
  phone VARCHAR(40),
  address TEXT,
  invoice_prefix VARCHAR(20) DEFAULT 'LND',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  address TEXT,
  membership VARCHAR(30) DEFAULT 'regular',
  points INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  duration VARCHAR(60) NOT NULL,
  active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  invoice VARCHAR(40) NOT NULL UNIQUE,
  customer_id INTEGER NOT NULL,
  service_id INTEGER NOT NULL,
  weight DECIMAL(8, 2) NOT NULL,
  total DECIMAL(12, 2) NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'Diterima',
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

CREATE TABLE payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  method VARCHAR(40) NOT NULL CHECK (method IN ('Cash', 'Transfer', 'QRIS', 'E-wallet')),
  amount DECIMAL(12, 2) NOT NULL,
  status VARCHAR(30) NOT NULL CHECK (status IN ('Paid', 'Unpaid', 'Partial')),
  paid_at DATETIME,
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(140) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  date DATE NOT NULL
);

CREATE TABLE staff (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL,
  contact VARCHAR(40),
  role VARCHAR(40) NOT NULL,
  shift VARCHAR(40) NOT NULL
);

CREATE TABLE deliveries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  type VARCHAR(30) NOT NULL CHECK (type IN ('Pickup', 'Delivery')),
  schedule DATETIME NOT NULL,
  courier VARCHAR(120),
  status VARCHAR(30) NOT NULL CHECK (status IN ('Pickup', 'Process', 'Delivery', 'Completed')),
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE promos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code VARCHAR(40) NOT NULL UNIQUE,
  type VARCHAR(30) NOT NULL CHECK (type IN ('Diskon', 'Voucher', 'Cashback')),
  value DECIMAL(10, 2) NOT NULL,
  active BOOLEAN DEFAULT 1
);
