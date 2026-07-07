# Guest Registration REST API Project

A beginner-friendly **full-stack Guest Registration system** built with:

* **Backend:** Node.js + Express + better-sqlite3
* **Frontend:** React + Vite
* **Database:** SQLite (`data.db`)
* **Testing:** Postman collection + environment

This project demonstrates a complete **Guest Registration REST API** with a React frontend for registering and viewing guests.

---

# Project Structure

```bash
project-root/
│
├── backend/
│   └── server/
│       ├── index.js
│       ├── data.db
│       └── package.json
│
├── frontend/
│   └── apiDemo/
│       ├── src/
│       │   ├── App.jsx
│       │   └── App.css
│       └── package.json
│
└── postman/
    ├── Hotel-management-API.postman_collection.json
    └── Hotel-management.postman_environment.json
```

---

# Features

## Backend Features

* Express REST API
* SQLite database using **better-sqlite3**
* Automatic table creation if it does not exist
* **Guest registration**
* **Unique email validation**
* **Password hashing** using **bcryptjs**
* **Pagination** for guest listing
* **Search** guests by name or email
* Fetch a **single guest by ID**
* **Update guest**
* **Delete guest**
* Validates guest age (**must be at least 18 years old**)
* Validates phone numbers with **country code**
* Stores metadata:

  * `Guest_ID`
  * `Created_At`
  * `Updated_At`
  * `registered_at`

## Frontend Features

* Guest registration form
* Character counter
* Loading indicator
* Search box
* Paginated guest list
* Avatar initials for each guest
* Dark mode / Light mode toggle
* Responsive layout
* Beginner-friendly code structure

## Postman Features

* Create guest (success)
* Create guest with duplicate email (409)
* Create guest with missing field (400)
* Read all guests with pagination
* Search guests
* Read one guest by ID
* Update guest
* Delete guest

---

# Guest Data Model

Each guest record includes the following categories of information:

## 1) Account Credentials

* Email address (unique username)
* Secure password
* Account status (`Active` / `Suspended`)

## 2) Personal Profile

* First Name
* Last Name
* Date of Birth
* Gender

## 3) Contact Information

* Phone number (with country code validation)
* Street
* City
* State
* Postal Code
* Country

## 4) Identity Verification

* ID Type
* ID Number
* ID Document Link

## 5) Payment Details

* Secure tokenized payment reference

## 6) System Metadata

* `Guest_ID`
* `Created_At`
* `Updated_At`
* `registered_at`

---

# Technologies Used

## Backend

* Node.js
* Express
* better-sqlite3
* cors
* bcryptjs

## Frontend

* React
* Vite
* CSS

## Testing

* Postman

---

# Database Table Design

The backend creates a **Guests** table automatically.

## SQL Table Script

```sql
CREATE TABLE IF NOT EXISTS Guests (
  Guest_ID INTEGER PRIMARY KEY AUTOINCREMENT,

  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  account_status TEXT NOT NULL DEFAULT 'Active',

  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  date_of_birth TEXT NOT NULL,
  gender TEXT,

  phone TEXT,
  street TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT,

  id_type TEXT,
  id_number TEXT,
  id_document_link TEXT,

  payment_token TEXT,

  name TEXT NOT NULL,
  registered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  Created_At TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  Updated_At TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

# API Endpoints

Base URL:

```bash
http://localhost:5000
```

---

## 1. Register Guest

### Endpoint

```http
POST /Guest
```

### Description

Registers a new guest in the system.

### Required Fields

* `email`
* `password`
* `first_name`
* `last_name`
* `date_of_birth`

### Validation Rules

* Email must be unique
* Guest must be at least **18 years old**
* Phone must include **country code**
* Missing required fields return **400**
* Duplicate email returns **409**

### Sample Request Body

```json
{
  "email": "guest@example.com",
  "password": "SecurePass@123",
  "account_status": "Active",
  "first_name": "John",
  "last_name": "Doe",
  "date_of_birth": "1998-05-10",
  "gender": "Male",
  "phone": "+919876543210",
  "street": "12 MG Road",
  "city": "Bengaluru",
  "state": "Karnataka",
  "postal_code": "560001",
  "country": "India",
  "id_type": "Passport",
  "id_number": "P1234567",
  "id_document_link": "https://example.com/id/john-doe-passport.pdf",
  "payment_token": "tok_visa_abc123xyz"
}
```

### Success Response

```json
{
  "message": "Guest registered successfully",
  "guest": {
    "Guest_ID": 1,
    "email": "guest@example.com",
    "account_status": "Active",
    "first_name": "John",
    "last_name": "Doe",
    "date_of_birth": "1998-05-10",
    "gender": "Male",
    "phone": "+919876543210",
    "street": "12 MG Road",
    "city": "Bengaluru",
    "state": "Karnataka",
    "postal_code": "560001",
    "country": "India",
    "id_type": "Passport",
    "id_number": "P1234567",
    "id_document_link": "https://example.com/id/john-doe-passport.pdf",
    "payment_token": "tok_visa_abc123xyz",
    "name": "John Doe",
    "registered_at": "2026-07-07 10:30:00",
    "Created_At": "2026-07-07 10:30:00",
    "Updated_At": "2026-07-07 10:30:00"
  }
}
```

---

## 2. Get All Guests

### Endpoint

```http
GET /Guest
```

### Query Parameters

* `page` → page number (default `1`)
* `limit` → number of records per page (default `5`)
* `search` → search by name or email

### Example

```http
GET /Guest?page=1&limit=5&search=john
```

### Response

```json
{
  "data": [
    {
      "Guest_ID": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+919876543210",
      "registered_at": "2026-07-07 10:30:00"
    }
  ],
  "page": 1,
  "limit": 5,
  "total": 1,
  "totalPages": 1
}
```

---

## 3. Get Single Guest by ID

### Endpoint

```http
GET /Guest/:id
```

### Example

```http
GET /Guest/1
```

### Success Response

```json
{
  "Guest_ID": 1,
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+919876543210"
}
```

### Not Found Response

```json
{
  "message": "Guest not found"
}
```

---

## 4. Update Guest

### Endpoint

```http
PUT /Guest/:id
```

### Description

Updates an existing guest record.

### Example Request Body

```json
{
  "email": "john.updated@example.com",
  "first_name": "John",
  "last_name": "Updated",
  "date_of_birth": "1995-05-10",
  "account_status": "Suspended",
  "phone": "+919999999999",
  "city": "Mysuru",
  "state": "Karnataka",
  "country": "India"
}
```

---

## 5. Delete Guest

### Endpoint

```http
DELETE /Guest/:id
```

### Description

Deletes a guest from the database.

### Success Response

```json
{
  "message": "Guest deleted successfully"
}
```

---

# Backend Setup

Go to the backend folder:

```bash
cd backend/server
```

## 1) Initialize npm

```bash
npm init -y
```

## 2) Install dependencies

Use **bcryptjs** to avoid native build issues on some systems:

```bash
npm install express cors better-sqlite3 bcryptjs
```

## 3) Start the backend server

```bash
node index.js
```

If successful, you should see:

```bash
Server running on http://localhost:5000
```

---

# Frontend Setup

Go to the frontend folder:

```bash
cd frontend/apiDemo
```

## Install dependencies

```bash
npm install
```

## Start the frontend

```bash
npm run dev
```

Vite will usually run at:

```bash
http://localhost:5173
```

---

# Frontend Functionality

The React app includes:

* **Guest registration form**
* **Dark mode toggle**
* **Search guests**
* **Pagination**
* **Character counter**
* **Loading state**
* **Avatar initials**
* **Responsive UI**

The form sends data to:

```bash
http://localhost:5000/Guest
```

---

# Postman Testing

Import the following files into Postman:

* `Hotel-management-API.postman_collection.json`
* `Hotel-management.postman_environment.json`

## Environment Variables

* `base_url = http://localhost:5000`
* `student_id = 1`

## Included Requests

* Create guest (success)
* Create guest duplicate email → **409**
* Create guest missing field → **400**
* Read all guests
* Search guests
* Read guest by ID
* Update guest
* Delete guest

---

# Validation Rules Implemented

## Email Validation

* Must be a valid email format
* Must be unique in the database

## Password Security

* Passwords are hashed using **bcryptjs**
* Plain text passwords are **never stored**

## Age Validation

* Guest must be **18 years or older**

## Phone Validation

* Must include country code
* Example:

```bash
+919876543210
```

---

# Example Workflow

## 1) Start backend

```bash
cd backend/server
node index.js
```

## 2) Start frontend

```bash
cd frontend/apiDemo
npm run dev
```

## 3) Open frontend in browser

```bash
http://localhost:5173
```

## 4) Register a guest

Fill the form and submit.

## 5) View guest list

Guests appear in the right-side list with:

* initials avatar
* name
* email
* status
* phone
* location
* guest ID
* registration date

---

# Example Guest Payload for `/api/guests/register`

If you want to use a route named `/api/guests/register`, the payload would still look like this:

```json
{
  "email": "jane@example.com",
  "password": "SecurePass@123",
  "account_status": "Active",
  "first_name": "Jane",
  "last_name": "Smith",
  "date_of_birth": "1997-08-15",
  "gender": "Female",
  "phone": "+919876543210",
  "street": "45 Residency Road",
  "city": "Bengaluru",
  "state": "Karnataka",
  "postal_code": "560025",
  "country": "India",
  "id_type": "Passport",
  "id_number": "N1234567",
  "id_document_link": "https://example.com/id/jane-smith-passport.pdf",
  "payment_token": "tok_card_987654321"
}
```

---

# Notes

## 1) Why use `bcryptjs` instead of `bcrypt`?

`bcryptjs` is easier for beginner projects because it avoids native build issues on some Windows systems.
In code, you can use it exactly like this:

```js
const bcrypt = require("bcryptjs");
```

## 2) Why is there a `name` field if we already have first and last name?

The project stores:

* `first_name`
* `last_name`
* combined `name`

This makes search and display simpler.

## 3) Why are update and delete routes included?

The prompt asked for Postman requests for:

* update
* delete

So those routes were added to make the collection fully usable.

---

# Common Commands

## Backend

```bash
cd backend/server
npm init -y
npm install express cors better-sqlite3 bcryptjs
node index.js
```

## Frontend

```bash
cd frontend/apiDemo
npm install
npm run dev
```

---

# Future Improvements

You can extend this project by adding:

* Login API
* JWT authentication
* File upload for ID documents
* Separate admin dashboard
* Better form validation
* Guest profile edit form
* Booking management
* Hotel room assignment
* Payment integration
* Export guest data to CSV/PDF

---

# Author / Learning Goal

This project is designed for **beginners learning full-stack development** using:

* Express REST APIs
* SQLite database handling
* React forms and state management
* API integration with fetch
* pagination, search, and dark mode UI

It is a good practice project for understanding **CRUD + REST API + frontend integration** in a simple way.
