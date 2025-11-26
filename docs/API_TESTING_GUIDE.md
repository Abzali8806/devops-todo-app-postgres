# API Testing Guide

This guide will help you test both the PostgreSQL and DynamoDB versions of the Todo API.

## 🛠️ Testing Tools

### Option 1: cURL (Command Line)
Available on all systems. Perfect for quick tests.

### Option 2: Postman
[Download Postman](https://www.postman.com/downloads/) for a GUI experience.

### Option 3: HTTPie
User-friendly command-line tool: `brew install httpie` (Mac) or `pip install httpie`

## 📝 Testing Checklist

Use this checklist to verify both applications work correctly:

- [ ] Health check endpoint
- [ ] Create a todo
- [ ] Get all todos
- [ ] Get single todo by ID
- [ ] Update a todo
- [ ] Delete a todo
- [ ] Get statistics
- [ ] Filter by completion status
- [ ] Filter by priority
- [ ] Handle errors (404, 400, etc.)

## 🧪 Test Cases

### 1. Health Check

**Purpose**: Verify the API is running

```bash
# cURL
curl http://localhost:3000/health

# HTTPie
http GET http://localhost:3000/health
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "API is running",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development"
}
```

---

### 2. Get API Info

**Purpose**: View API information

```bash
# cURL
curl http://localhost:3000/

# HTTPie
http GET http://localhost:3000/
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "DevOps Todo API - PostgreSQL Version",
  "version": "1.0.0",
  "endpoints": {
    "health": "/health",
    "todos": "/api/todos",
    "stats": "/api/todos/stats"
  }
}
```

---

### 3. Create a Todo

**Purpose**: Add a new todo item

```bash
# cURL
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Docker",
    "description": "Complete Docker tutorial for containerization",
    "priority": "high"
  }'

# HTTPie
http POST http://localhost:3000/api/todos \
  title="Learn Docker" \
  description="Complete Docker tutorial for containerization" \
  priority="high"
```

**Expected Response (201 Created):**

PostgreSQL version:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Docker",
    "description": "Complete Docker tutorial for containerization",
    "completed": false,
    "priority": "high",
    "due_date": null,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

DynamoDB version:
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Learn Docker",
    "description": "Complete Docker tutorial for containerization",
    "completed": "false",
    "priority": "high",
    "dueDate": null,
    "createdAt": 1705315200000,
    "updatedAt": 1705315200000
  }
}
```

**⚠️ Note the ID difference:**
- PostgreSQL: Integer (1, 2, 3...)
- DynamoDB: UUID string

**Save the ID from the response for the next tests!**

---

### 4. Create Multiple Todos

Create several todos for testing:

```bash
# Todo 2
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Setup Terraform",
    "description": "Install and configure Terraform for AWS",
    "priority": "high"
  }'

# Todo 3
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Ansible",
    "description": "Study configuration management with Ansible",
    "priority": "medium"
  }'

# Todo 4
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write Documentation",
    "description": "Document the deployment process",
    "priority": "low"
  }'
```

---

### 5. Get All Todos

**Purpose**: Retrieve all todo items

```bash
# cURL
curl http://localhost:3000/api/todos

# HTTPie
http GET http://localhost:3000/api/todos
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": "...",
      "title": "Write Documentation",
      "description": "Document the deployment process",
      "completed": false,
      "priority": "low",
      "created_at": "..."
    },
    ...
  ]
}
```

**Note**: Items are ordered by `created_at` DESC (newest first)

---

### 6. Get Single Todo

**Purpose**: Retrieve a specific todo by ID

```bash
# PostgreSQL version (use integer ID)
curl http://localhost:3000/api/todos/1

# DynamoDB version (use UUID)
curl http://localhost:3000/api/todos/550e8400-e29b-41d4-a716-446655440000
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "title": "Learn Docker",
    "description": "Complete Docker tutorial for containerization",
    "completed": false,
    "priority": "high",
    ...
  }
}
```

---

### 7. Update a Todo

**Purpose**: Modify an existing todo

```bash
# Complete a todo
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true
  }'

# Update multiple fields
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Docker - COMPLETED",
    "completed": true,
    "priority": "medium"
  }'
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "title": "Learn Docker - COMPLETED",
    "completed": true,
    "priority": "medium",
    "updated_at": "2024-01-15T11:00:00.000Z"
  }
}
```

---

### 8. Filter Todos

**Purpose**: Query todos with filters

```bash
# Get only completed todos
curl "http://localhost:3000/api/todos?completed=true"

# Get only incomplete todos
curl "http://localhost:3000/api/todos?completed=false"

# Get high priority todos
curl "http://localhost:3000/api/todos?priority=high"

# Combine filters
curl "http://localhost:3000/api/todos?completed=false&priority=high"
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    // Only todos matching the filters
  ]
}
```

---

### 9. Get Statistics

**Purpose**: View aggregated statistics

```bash
# cURL
curl http://localhost:3000/api/todos/stats

# HTTPie
http GET http://localhost:3000/api/todos/stats
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": "4",
    "completed": "1",
    "pending": "3",
    "high_priority": "2",
    "medium_priority": "1",
    "low_priority": "1"
  }
}
```

---

### 10. Delete a Todo

**Purpose**: Remove a todo item

```bash
# Delete by ID
curl -X DELETE http://localhost:3000/api/todos/1

# HTTPie
http DELETE http://localhost:3000/api/todos/1
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

---

## ❌ Error Testing

Test how the API handles errors:

### Test 1: Create Todo Without Title (400 Bad Request)

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "description": "No title provided"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

### Test 2: Invalid Priority (400 Bad Request)

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "priority": "urgent"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Priority must be low, medium, or high",
      "param": "priority",
      "location": "body"
    }
  ]
}
```

### Test 3: Get Non-Existent Todo (404 Not Found)

```bash
# PostgreSQL
curl http://localhost:3000/api/todos/999999

# DynamoDB
curl http://localhost:3000/api/todos/00000000-0000-0000-0000-000000000000
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Todo not found"
}
```

### Test 4: Invalid UUID (DynamoDB only) (400 Bad Request)

```bash
curl http://localhost:3000/api/todos/invalid-id
```

**Expected Response:**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "ID must be a valid UUID",
      "param": "id",
      "location": "params"
    }
  ]
}
```

### Test 5: Invalid Route (404 Not Found)

```bash
curl http://localhost:3000/api/invalid
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Route not found",
  "path": "/api/invalid"
}
```

---

## 🔄 Full Test Script

Save this as `test-api.sh`:

```bash
#!/bin/bash

# Configuration
BASE_URL="http://localhost:3000"
API_URL="${BASE_URL}/api/todos"

echo "================================"
echo "Todo API Test Script"
echo "================================"
echo ""

# Test 1: Health Check
echo "Test 1: Health Check"
curl -s "${BASE_URL}/health" | jq .
echo ""

# Test 2: Create Todo
echo "Test 2: Create Todo"
RESPONSE=$(curl -s -X POST "${API_URL}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Todo",
    "description": "This is a test",
    "priority": "high"
  }')
echo "$RESPONSE" | jq .

# Extract ID (works for both versions)
TODO_ID=$(echo "$RESPONSE" | jq -r '.data.id')
echo "Created Todo ID: $TODO_ID"
echo ""

# Test 3: Get All Todos
echo "Test 3: Get All Todos"
curl -s "${API_URL}" | jq .
echo ""

# Test 4: Get Single Todo
echo "Test 4: Get Single Todo"
curl -s "${API_URL}/${TODO_ID}" | jq .
echo ""

# Test 5: Update Todo
echo "Test 5: Update Todo"
curl -s -X PUT "${API_URL}/${TODO_ID}" \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "title": "Test Todo - COMPLETED"
  }' | jq .
echo ""

# Test 6: Get Statistics
echo "Test 6: Get Statistics"
curl -s "${API_URL}/stats" | jq .
echo ""

# Test 7: Filter Completed
echo "Test 7: Filter Completed Todos"
curl -s "${API_URL}?completed=true" | jq .
echo ""

# Test 8: Delete Todo
echo "Test 8: Delete Todo"
curl -s -X DELETE "${API_URL}/${TODO_ID}" | jq .
echo ""

# Test 9: Verify Deletion (should return 404)
echo "Test 9: Verify Deletion (should fail)"
curl -s "${API_URL}/${TODO_ID}" | jq .
echo ""

echo "================================"
echo "All Tests Complete!"
echo "================================"
```

Make it executable and run:
```bash
chmod +x test-api.sh
./test-api.sh
```

**Prerequisites for script:**
- `jq` installed: `brew install jq` (Mac) or `apt-get install jq` (Linux)

---

## 📦 Postman Collection

### Import This Collection

Create a file `todo-api.postman_collection.json`:

```json
{
  "info": {
    "name": "DevOps Todo API",
    "description": "Complete API test collection for PostgreSQL and DynamoDB versions",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:3000"
    },
    {
      "key": "todo_id",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/health",
          "host": ["{{base_url}}"],
          "path": ["health"]
        }
      }
    },
    {
      "name": "Create Todo",
      "event": [
        {
          "listen": "test",
          "script": {
            "exec": [
              "pm.collectionVariables.set('todo_id', pm.response.json().data.id);"
            ]
          }
        }
      ],
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"title\": \"Learn DevOps\",\n  \"description\": \"Complete DevOps learning project\",\n  \"priority\": \"high\"\n}"
        },
        "url": {
          "raw": "{{base_url}}/api/todos",
          "host": ["{{base_url}}"],
          "path": ["api", "todos"]
        }
      }
    },
    {
      "name": "Get All Todos",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/todos",
          "host": ["{{base_url}}"],
          "path": ["api", "todos"]
        }
      }
    },
    {
      "name": "Get Todo by ID",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/todos/{{todo_id}}",
          "host": ["{{base_url}}"],
          "path": ["api", "todos", "{{todo_id}}"]
        }
      }
    },
    {
      "name": "Update Todo",
      "request": {
        "method": "PUT",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"completed\": true,\n  \"title\": \"Learn DevOps - DONE!\"\n}"
        },
        "url": {
          "raw": "{{base_url}}/api/todos/{{todo_id}}",
          "host": ["{{base_url}}"],
          "path": ["api", "todos", "{{todo_id}}"]
        }
      }
    },
    {
      "name": "Delete Todo",
      "request": {
        "method": "DELETE",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/todos/{{todo_id}}",
          "host": ["{{base_url}}"],
          "path": ["api", "todos", "{{todo_id}}"]
        }
      }
    },
    {
      "name": "Get Statistics",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/todos/stats",
          "host": ["{{base_url}}"],
          "path": ["api", "todos", "stats"]
        }
      }
    }
  ]
}
```

**Import into Postman:**
1. Open Postman
2. Click "Import" button
3. Drag the JSON file or select it
4. Run the collection!

---

## 🎯 Differences Between Versions

When testing both versions, note these differences:

| Feature | PostgreSQL | DynamoDB |
|---------|-----------|----------|
| **ID Format** | Integer (1, 2, 3) | UUID string |
| **Completed Field** | Boolean (`true`, `false`) | String (`"true"`, `"false"`) |
| **Timestamp Format** | ISO 8601 string | Unix timestamp (number) |
| **Date Fields** | `created_at`, `updated_at` | `createdAt`, `updatedAt` |
| **Null Values** | `null` | May be `null` or omitted |

---

## 🐛 Troubleshooting

### Connection Refused
```bash
curl: (7) Failed to connect to localhost port 3000: Connection refused
```
**Solution**: Make sure the server is running (`npm start`)

### 500 Internal Server Error
Check server logs for:
- Database connection issues
- Missing environment variables
- Code errors

### 401 Unauthorized (if you add auth later)
Include authentication token in headers:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/todos
```

---

## ✅ Success Criteria

You've successfully tested the API when:
- ✅ All CRUD operations work
- ✅ Filtering works correctly
- ✅ Statistics endpoint returns accurate data
- ✅ Error responses are appropriate
- ✅ Response times are reasonable (<200ms local)
- ✅ Both PostgreSQL and DynamoDB versions behave consistently

---

## 📚 Next Steps

After manual testing:
1. Run the automated test suite: `npm test`
2. Test with Docker: Build and test containerized version
3. Test on AWS: Deploy and test production environment
4. Load testing: Use tools like Apache Bench or Artillery
5. Security testing: Test for common vulnerabilities

Happy testing! 🎉
