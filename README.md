# CampusConnect – Placement & Internship Tracker

## 1. Project Overview

CampusConnect is a MERN stack web application designed to help students manage and track their placement and internship applications in one place.

Students can record company details, job roles, application dates, deadlines, salary information and application status.

## 2. Features

- Add new placement and internship applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search by company name or job role.
- Filter applications by status.
- Track application dates and deadlines.
- Store application information in MongoDB Atlas.
- Validate required fields and salary values.
- Display success and error messages.

## 3. Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- Mongoose
- REST APIs

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Code0 VS Code Extension
- Git and GitHub
- Postman

## 4. Project Architecture

```text
CampusConnect/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Database Model

| Field | Description |
|---|---|
| companyName | Company name |
| role | Job role |
| location | Job location |
| salary | Salary or stipend |
| jobType | Internship, Full-time or Part-time |
| status | Applied, Shortlisted, Interview, Selected or Rejected |
| applicationDate | Date of application |
| deadline | Application deadline |
| notes | Additional information |

MongoDB timestamps are enabled to maintain creation and update dates.

## 6. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the repository

```bash
git clone https://github.com/KAVYA-D05/CampusConnect.git
cd CampusConnect
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure environment variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string. Never commit actual credentials to GitHub.

### Step 4: Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### Step 5: Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## 8. Testing and Validation

The application workflows and backend APIs were tested using Postman and the browser.

| Test | Expected result |
|---|---|
| Retrieve applications | 200 OK |
| Create application | 201 Created |
| Submit invalid application data | 400 Bad Request |
| Update application | 200 OK |
| Delete application | 200 OK |

Validation checks include required company name, required job role and non-negative salary.

## 9. Code0 AI Development Experience

The Code0 VS Code Extension was used as an AI development assistant during development.

### Activity 1: Project Understanding
- Asked Code0 to analyze the CampusConnect repository.
- Used its explanation to understand the frontend and backend structure.
- Independently reviewed the project folders and source files.

### Activity 2: Backend API Development
- Used Code0 assistance to understand Express routes and controller implementation.
- Reviewed application creation and retrieval APIs.
- Verified API responses using Postman.

### Activity 3: Database Integration
- Used Code0 to understand the Mongoose application model and MongoDB connection.
- Independently checked schema fields and validation rules.
- Verified that application records were stored and retrieved successfully.

### Activity 4: Frontend Development
- Used Code0 assistance while developing the React application form and application listing interface.
- Reviewed API integration using Axios.
- Independently tested adding and displaying applications in the browser.

### Activity 5: Debugging and Testing
- Used Code0 to help identify implementation issues.
- Tested update and delete endpoints using Postman.
- Verified successful API responses and checked frontend behavior.

### Independent Verification

AI assistance was used as a development aid. The implementation was reviewed and tested independently using Visual Studio Code, Postman, the browser and MongoDB Atlas.

## 10. Known Limitations

- The current application is designed as a student placement-tracking tool.
- User authentication and individual student accounts are not currently included.
- The application requires a running backend and MongoDB connection.

## 11. GitHub Repository

**Repository:** https://github.com/KAVYA-D05/CampusConnect

---

Developed as a MERN Stack Technical Assessment Project for Frigga Cloud Labs.