# Habit Tracker Documentation

## REST API Endpoints

`POST /api/auth/register`

**Purpose:** Register a new user account.
**Authentication:** None

**Headers:**

```http
Content-Type: application/json
```

**Request:**

```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response:**

```json
{
  "token": "string",
  "user": { "id": "string", "name": "string", "email": "string" }
}
```

`POST /api/auth/login`

**Purpose:** Authenticate the user.
**Authentication:** None

**Headers:**

```http
Content-Type: application/json
```

**Request:**

```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**

```json
{
  "token": "string",
  "user": { "id": "string", "name": "string", "email": "string" }
}
```

`GET /api/auth/me`

**Purpose:** Getting the user profile.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Response:**

```json
{
  "user": { "id": "string", "name": "string", "email": "string" }
}
```

---

`GET /api/habits`

**Purpose:** Fetch all of the users habits.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Response:**

```json
[
  {
    "userId": "string",
    "name": "string",
    "description": "string",
    "icon": "string"
  }
]
```

`POST /api/habits/add`

**Purpose:** Create a new habit.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Request:**

```json
{
  "name": "string",
  "description": "string",
  "icon": "string"
}
```

**Response:**

```json
{
  "userId": "string",
  "name": "string",
  "description": "string",
  "icon": "string"
}
```

`PATCH /api/habits/update`

**Purpose:** Updating a habit.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Request:**

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "icon": "string"
}
```

**Response:**

```json
{
  "userId": "string",
  "name": "string",
  "description": "string",
  "icon": "string"
}
```

`DELETE /api/habits/delete`

**Purpose:** Deleting a habit.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Request:**

```json
{
  "habitId": "string"
}
```

**Response:**

```json
{
  "success": "boolean"
}
```

---

`GET /api/dailyEntry/:date`

**Purpose:** Get todays daily entries.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Parameter:**

`date - dd/mm/yyyy`

**Response:**

```json
{
  "userId": "string",
  "date": "string",
  "habits": [
    {
      "habit": "string",
      "completed": "boolean"
    }
  ]
}
```

`PATCH /api/dailyEntry/update`

**Purpose:** Update todays daily entries.
**Authentication:** Required

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Request:**

```json
{
    "habitId": "string",
    "date": "string",
    "completed":"boolean"
}
```

**Response:**

```json
{
  "userId": "string",
  "date": "string",
  "habits": [
    {
      "habit": "string",
      "completed": "boolean"
    }
  ]
}
```

---

## Dependencies

### Runtime Dependencies

| Package | Version | License | Purpose |
| ---  | --- | --- | --- |
| bcrypt | ^6.0.0 | MIT | Hashing passwords |
| dotenv | ^17.4.2 | MIT | Environment variables |
| express | ^5.2.1 | MIT | Web framework for Node.js |
| jsonwebtoken | ^9.0.3 | MIT | An implementation of JSON Web Tokens |
| mongoose | ^9.9.1 | MIT | MongoDB ODM |

### Dev Dependencies
| Package | Version | License | Purpose |
| ---  | --- | --- | --- |
| @tailwindcss/cli | ^4.3.3 | MIT | CLI for Tailwind |
| tailwindcss | ^4.3.3 | MIT | Tailwind dev took |
| concurrently | ^10.0.4 | MIT | Run multiple commands concurrently |


## Credentials
An exmaple of the credentials is in `.env.example`

```dotenv
MONGODB_URI=your-mongodb-uri
JWT_SECRET=random-secet
```

## Feedback

Feedback can be sent to my email address:
[mark@equinimcollege.com](mailto:mark@equinimcollege.com)

### Process

1. Feedback is logged and catagorised and assigned a priority.
2. Urgent feedback is fast-tracked.
3. Feedback is published in release/update notes.
4. Changes are reviewed and tested.
5. Feedback policy is reviewed quartely.

### Guidelines and Policies

- Privacy Policy
- Terms of Service
- Copyright

--- 

## Code Commit Procedure

1. Create a new feature branch.
2. Make changes and test locally.
3. Commit changes to new branch.
4. Create a pull request to dev or main branch.
5. Review and merge changes, handle code conflicts.
6. CI/CD workflow is handled by Vercel.
7. Ensure deployment was successful by checking Vercel logs.
8. Delete feature branch.

### Best practices
- Committing frequently
- Using clear messages
- Participating in reviews
- Maintaining tests
- Updating documentation