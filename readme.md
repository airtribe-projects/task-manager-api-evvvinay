# Task Manager API

A RESTful API for managing tasks built with Node.js and Express.js. Features full CRUD operations with file-based persistence.

## Prerequisites

- Node.js >= 18.0.0
- npm

## Installation

```bash
# Install dependencies
npm install

# Start the server
npm start

# Run tests
npm test
```

## Project Structure

```
task-manager/
├── app.js              # Express application and routes
├── server.js           # Server entry point
├── tasks.json          # Task data storage
├── package.json        # Dependencies
└── test/
    └── server.test.js  # Test suite
```

## API Endpoints

### Get All Tasks
```http
GET /tasks
```

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Set up environment",
    "description": "Install Node.js, npm, and git",
    "completed": true
  }
]
```

### Get Task by ID
```http
GET /tasks/:id
```

**Response (200):**
```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true
}
```

**Response (404):**
```json
{
  "error": "Task not found"
}
```

### Create Task
```http
POST /tasks
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "completed": false
}
```

**Response (201):**
```json
{
  "id": 16,
  "title": "New Task",
  "description": "Task description",
  "completed": false
}
```

**Response (400):**
```json
{
  "error": "Missing required fields: title, description, and completed are required"
}
```

### Update Task
```http
PUT /tasks/:id
Content-Type: application/json

{
  "title": "Updated Task",
  "description": "Updated description",
  "completed": true
}
```

**Response (200):**
```json
{
  "id": 1,
  "title": "Updated Task",
  "description": "Updated description",
  "completed": true
}
```

**Response (404):**
```json
{
  "error": "Task not found"
}
```

**Response (400):**
```json
{
  "error": "Invalid data types: title and description must be strings, completed must be boolean"
}
```

### Delete Task
```http
DELETE /tasks/:id
```

**Response (200):**
```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true
}
```

**Response (404):**
```json
{
  "error": "Task not found"
}
```

## Testing with cURL

```bash
# Get all tasks
curl http://localhost:3000/tasks

# Get task by ID
curl http://localhost:3000/tasks/1

# Create new task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"Build REST APIs","completed":false}'

# Update task
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","description":"Updated desc","completed":true}'

# Delete task
curl -X DELETE http://localhost:3000/tasks/1
```

## Testing with Postman

1. Import the following endpoints into Postman
2. Set base URL: `http://localhost:3000`
3. Test each endpoint with different payloads

## Validation Rules

- **title**: Required, must be string
- **description**: Required, must be string  
- **completed**: Required, must be boolean (not string "true"/"false")

## Error Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **404**: Not Found
- **500**: Internal Server Error

## Data Persistence

Tasks are stored in `tasks.json` and persist across server restarts. The file is automatically created with seed data if it doesn't exist.

## Running Tests

```bash
npm test
```

Tests validated:
- Creating tasks with valid/invalid data
- Reading all tasks and individual tasks
- Updating tasks with valid/invalid data
- Deleting tasks
- Error handling (404, 400)

## License

ISC