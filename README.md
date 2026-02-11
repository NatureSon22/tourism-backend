# Intern Backend Boilerplate

A minimal Node.js + Express + MySQL backend for learning purposes.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Run the schema file in MySQL
mysql -u root -p < database/schema.sql
```

### 3. Configure Environment
```bash
# Copy the example env file
cp .env.example .env

# Edit .env with your database credentials
```

### 4. Start the Server
```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

## API Endpoints

| Method | Endpoint              | Description                    |
|--------|----------------------|--------------------------------|
| GET    | /health              | Health check                   |
| GET    | /api/users           | Get all users                  |
| GET    | /api/users/:id       | Get user by ID                 |
| POST   | /api/users           | Create a user                  |
| POST   | /api/users/register  | Create user (with transaction) |
| PUT    | /api/users/:id       | Update a user                  |
| DELETE | /api/users/:id       | Delete a user                  |

## Example Requests

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com", "status": "active"}'
```

### Get All Users
```bash
curl http://localhost:3000/api/users
```

### Get User by ID
```bash
curl http://localhost:3000/api/users/1
```

### Update User
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated Name", "email": "updated@example.com", "status": "inactive"}'
```

### Delete User
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## Project Structure

```
src/
├── config/
│   └── database.js      # MySQL connection pool
├── controllers/
│   └── user.controller.js  # Request handlers
├── routes/
│   └── user.routes.js   # URL route definitions
├── app.js               # Express configuration
└── server.js            # Entry point
```

## Learning Notes

- **Routes** define WHAT URLs exist
- **Controllers** define WHAT HAPPENS when those URLs are called
- All database queries use **raw SQL** with prepared statements
- The `?` placeholders in SQL prevent injection attacks
