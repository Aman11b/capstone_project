# Capstone Project — Postman API Testing Guide

**Base URL:** `http://localhost:4000`

## 1. Start the project

Open your WSL terminal:

```bash
cd ~/capstone_project
npm run dev
```

Keep the server running.

Your PostgreSQL Docker container should also be running:

```bash
docker ps
```

If it isn't running:

```bash
docker compose up -d
```

---

## 2. Create a Postman Environment

Create an environment named `Capstone Local`.

Add these variables:

| Variable  | Initial value           |
| --------- | ----------------------- |
| `baseUrl` | `http://localhost:4000` |
| `token`   | Leave empty             |
| `taskId`  | Leave empty             |

Select this environment before running requests.

---

## 3. Authentication APIs

### 01 — Register User

| Setting       | Value                           |
| ------------- | ------------------------------- |
| Method        | POST                            |
| URL           | `{{baseUrl}}/api/auth/register` |
| Authorization | No Auth                         |
| Body          | raw → JSON                      |

```json
{
  "email": "aman@example.com",
  "password": "Password123"
}
```

Expected: Registration successful.

**Note:** Register only once. If the user already exists, skip registration and proceed to login.

### 02 — Login User

| Setting       | Value                        |
| ------------- | ---------------------------- |
| Method        | POST                         |
| URL           | `{{baseUrl}}/api/auth/login` |
| Authorization | No Auth                      |
| Body          | raw → JSON                   |

```json
{
  "email": "aman@example.com",
  "password": "Password123"
}
```

Expected: `200 OK` with an access token.

In the Postman **Tests** tab, add:

```javascript
const response = pm.response.json();

pm.environment.set("token", response.data.accessToken);
```

This automatically saves the JWT into your `token` environment variable.

### 03 — Get Current User

| Setting       | Value                     |
| ------------- | ------------------------- |
| Method        | GET                       |
| URL           | `{{baseUrl}}/api/auth/me` |
| Authorization | Bearer Token              |
| Token         | `{{token}}`               |

Expected: `200 OK` with the authenticated user's ID, email and role.

---

## 4. User Task APIs

All task endpoints should use:

**Authorization → Bearer Token → `{{token}}`**

Also add this header for requests with JSON bodies:

```text
Content-Type: application/json
```

| No. | Operation       | Method | URL                                |
| --- | --------------- | ------ | ---------------------------------- |
| 04  | Create Task     | POST   | `{{baseUrl}}/api/tasks`            |
| 05  | Get All Tasks   | GET    | `{{baseUrl}}/api/tasks`            |
| 06  | Get Single Task | GET    | `{{baseUrl}}/api/tasks/{{taskId}}` |
| 07  | Update Task     | PATCH  | `{{baseUrl}}/api/tasks/{{taskId}}` |
| 08  | Delete Task     | DELETE | `{{baseUrl}}/api/tasks/{{taskId}}` |

For requests 04 and 07, use **Body → raw → JSON**.

For requests 06, 07 and 08, set `taskId` to the ID of an existing task.

---

```
docker exec -it nodejs-capstone-project psql -U postgres -d nodejs-capstone

```

**Important:** You do not need to register every day. Your user account persists in PostgreSQL. Login generates a fresh access token for your testing session.
