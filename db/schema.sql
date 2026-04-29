-- User Table
CREATE TABLE User (
  id SERIAL PRIMARY KEY,
  displayName VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  shippingAddress TEXT,
  billingAddress TEXT,
  phoneNumber VARCHAR(20)
);

-- Product Table
CREATE TABLE Product (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price FLOAT NOT NULL,
  stock INT NOT NULL,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  description TEXT,
  imageUrl TEXT,
  category VARCHAR(100)
);

-- Cart Table
CREATE TABLE Cart (
  id SERIAL PRIMARY KEY,
  userId INT NOT NULL REFERENCES User(id),
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CartItem Table
CREATE TABLE CartItem (
  id SERIAL PRIMARY KEY,
  cartId INT NOT NULL REFERENCES Cart(id),
  productId INT NOT NULL REFERENCES Product(id),
  quantity INT NOT NULL
);

-- Order Table
CREATE TABLE "Order" (
  id SERIAL PRIMARY KEY,
  userId INT NOT NULL REFERENCES User(id),
  orderDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  totalAmount FLOAT NOT NULL,
  status VARCHAR(50) NOT NULL,
  shippingAddressUsed TEXT,
  billingAddressUsed TEXT
);

-- OrderItem Table
CREATE TABLE OrderItem (
  id SERIAL PRIMARY KEY,
  orderId INT NOT NULL REFERENCES "Order"(id),
  productId INT NOT NULL REFERENCES Product(id),
  quantity INT NOT NULL,
  priceAtTimeOfPurchase FLOAT NOT NULL
);
