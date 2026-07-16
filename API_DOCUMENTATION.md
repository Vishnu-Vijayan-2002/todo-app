# API Documentation

Base URL: `http://localhost:5000`

---

## `GET /api/todos`

Retrieves a list of all todos in the system.

- **Method:** `GET`
- **URL Params:** None
- **Data Params:** None
- **Success Response:**
  - **Code:** 200 OK
  - **Content:**
    ```json
    [
      {
        "id": 1,
        "title": "Buy groceries",
        "description": "Milk, eggs, and bread",
        "dueDate": "2026-12-31T00:00:00.000Z",
        "priority": "Medium",
        "completed": false,
        "createdAt": "2026-07-16T10:00:00.000Z",
        "updatedAt": "2026-07-16T10:00:00.000Z"
      }
    ]
    ```

---

## `GET /api/todos/:id`

Retrieves a single todo by its unique ID.

- **Method:** `GET`
- **URL Params:**
  - Required: `id=[integer]`
- **Data Params:** None
- **Success Response:**
  - **Code:** 200 OK
  - **Content:**
    ```json
    {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, eggs, and bread",
      "dueDate": "2026-12-31T00:00:00.000Z",
      "priority": "Medium",
      "completed": false,
      "createdAt": "2026-07-16T10:00:00.000Z",
      "updatedAt": "2026-07-16T10:00:00.000Z"
    }
    ```
- **Error Response:**
  - **Code:** 404 Not Found
  - **Content:** `{ "success": false, "message": "Todo not found" }`

---

## `POST /api/todos`

Creates a new todo item.

- **Method:** `POST`
- **URL Params:** None
- **Data Params:**
  - Required:
    - `title` (string): The title of the task.
  - Optional:
    - `description` (string): Detailed notes.
    - `dueDate` (string/ISO-8601): Deadline.
    - `priority` (string): 'Low', 'Medium', or 'High'.
- **Success Response:**
  - **Code:** 201 Created
  - **Content:**
    ```json
    {
      "id": 2,
      "title": "Finish Assignment",
      "description": "Complete MERN app",
      "dueDate": null,
      "priority": "Medium",
      "completed": false,
      "createdAt": "2026-07-16T10:05:00.000Z",
      "updatedAt": "2026-07-16T10:05:00.000Z"
    }
    ```

---

## `PUT /api/todos/:id`

Updates an existing todo item. Used for updating details or toggling completion status.

- **Method:** `PUT`
- **URL Params:**
  - Required: `id=[integer]`
- **Data Params:** (All are optional, only provide fields to update)
  - `title` (string)
  - `description` (string)
  - `dueDate` (string/ISO-8601)
  - `priority` (string)
  - `completed` (boolean)
- **Success Response:**
  - **Code:** 200 OK
  - **Content:**
    ```json
    {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, eggs, and bread",
      "dueDate": "2026-12-31T00:00:00.000Z",
      "priority": "Medium",
      "completed": true,
      "createdAt": "2026-07-16T10:00:00.000Z",
      "updatedAt": "2026-07-16T10:10:00.000Z"
    }
    ```

---

## `DELETE /api/todos/:id`

Deletes a specific todo item permanently from the database.

- **Method:** `DELETE`
- **URL Params:**
  - Required: `id=[integer]`
- **Data Params:** None
- **Success Response:**
  - **Code:** 204 No Content
  - **Content:** None
- **Error Response:**
  - **Code:** 404 Not Found
  - **Content:** `{ "success": false, "message": "Todo not found" }`
