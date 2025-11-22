# API Requirements
The company stakeholders want to create an online storefront to showcase their great product ideas. Users need to be able to browse an index of all products, see the specifics of a single product, and add products to an order that they can view in a cart page. You have been tasked with building the API that will support this application, and your coworker is building the frontend.

These are the notes from a meeting with the frontend developer that describe what endpoints the API needs to supply, as well as data shapes the frontend and backend have agreed meet the requirements of the application. 

## API Endpoints

#### Products
- Index: `/products` [GET]
- Show: `/products/:id` [GET]
- Create: `/products` [POST] [token required]
- Products by category: `/products/category/:category` [GET]

#### Users
- Index: `/users` [GET] [token required]
- Show: `/users/:id` [GET] [token required]
- Create (Register): `/users/register` [POST]
- Authenticate (Login): `/users/login` [POST]

#### Orders
- Create Order: `/orders` [POST] [token required]
- Current Order by user: `/users/:id/orders/current` [GET] [token required]
- Completed Orders by user: `/users/:id/orders/completed` [GET] [token required]
- Add Product to Order: `/orders/:id/products` [POST] [token required]

## Database Schema

#### Users Table
- id: SERIAL PRIMARY KEY
- firstname: VARCHAR(100)
- lastname: VARCHAR(100)
- password: VARCHAR(255)

#### Products Table
- id: SERIAL PRIMARY KEY
- name: VARCHAR(200)
- price: NUMERIC(10, 2)
- category: VARCHAR(100)

#### Orders Table
- id: SERIAL PRIMARY KEY
- user_id: INTEGER [foreign key to users table]
- status: VARCHAR(50) (default: 'active')

#### Order_Products Table
- id: SERIAL PRIMARY KEY
- order_id: INTEGER [foreign key to orders table]
- product_id: INTEGER [foreign key to products table]
- quantity: INTEGER