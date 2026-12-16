# Server

Express REST API with MongoDB (Mongoose).

## Requirements
Node.js 18+ and MongoDB running locally. Database: `zerolifestyle` (collections: products, users, orders).

## Run
Create `.env` in this folder:

    PORT=3000
    MONGO_URI=mongodb://127.0.0.1:27017/zerolifestyle
    JWT_SECRET=any-long-random-text

Then:

    npm install
    npm run seed
    npm start

Open http://localhost:3000

## API
| Method | Route | Login needed |
|---|---|---|
| GET | /api/products | No |
| GET | /api/products/:id | No |
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| POST | /api/orders | Yes (Bearer token) |
