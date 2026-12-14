# CampusConnect – Placement & Internship Tracker

## 1. Project Overview

CampusConnect is a MERN stack web application designed to help students manage and track their placement and internship applications in one place.

Students can record company details, job roles, locations, application dates, deadlines, salary information, and application statuses. The application provides a centralized platform to organize and monitor placement opportunities.

## 2. Features and Functionality

- Add new placement and internship applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search applications by company name or job role.
- Filter applications based on status.
- Track application dates and deadlines.
- Store application information in MongoDB Atlas.
- Validate required fields and salary values.
- Display success and error messages.
- Maintain application records using CRUD operations.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend development |
| Node.js | Backend runtime |
| Mongoose | MongoDB object modelling |
| Vite | Frontend development server |
| JavaScript | Application logic |
| CSS | User interface styling |
| Git and GitHub | Version control |

## 4. Application Architecture

The project follows a client-server architecture.

### Frontend
- Built using React.js.
- Provides the application form and application listing.
- Handles user interactions.
- Communicates with backend APIs using an API service.

### Backend
- Built using Node.js and Express.js.
- Provides REST API endpoints.
- Handles create, read, update, and delete operations.
- Validates application data.

### Database
- MongoDB Atlas stores application records.
- Mongoose defines the application schema and manages database operations.

### Project Structure

```text
CampusConnect/
│
├── client/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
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
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Setup and Installation

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/KAVYA-D05/CampusConnect.git
```

### Step 2: Open the Project

```bash
cd CampusConnect
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

Do not upload your `.env` file or database credentials to GitHub.

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd CampusConnect/client
npm install
```

## 6. How to Run the Application

### Start the Backend

From the server directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Start the Frontend

From the client directory:

```bash
npm run dev
```

Open the Vite URL in your browser, usually:

```text
http://localhost:5173
```

The frontend communicates with the backend APIs to manage application records.

## 7. API Endpoints

Base URL:

```text
http://localhost:5000/api/applications
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Fetch all applications |
| POST | `/api/applications` | Create a new application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## 8. Testing and Validation

The application APIs were tested using Postman.

The following operations were verified:

- Create application – 201 Created.
- Fetch applications – 200 OK.
- Update application – 200 OK.
- Delete application – 200 OK.
- Invalid application data – 400 Bad Request.

Validation includes required company name and role fields, non-negative salary values, and allowed job types and application statuses.

## 9. AI Development Experience – Code0

I used the Code0 VS Code extension during development to assist with understanding the project structure, developing functionality, and debugging.

Code0 helped me understand implementation approaches and review code. I independently checked the generated changes, ran the application, and tested the APIs using Postman.

### Development Activities Using Code0

1. **Project Understanding:** Used Code0 to understand the MERN project structure and the responsibilities of frontend, backend, and database components. I independently verified the folders and files in VS Code.

2. **Backend API Development:** Used Code0 assistance while working on application controller logic and Express routes for CRUD operations. I verified the endpoints using Postman.

3. **Frontend Development:** Used Code0 assistance while developing and improving the React application interface and its application management functionality. I tested the form and application listing in the browser.

4. **API Integration:** Used Code0 assistance while connecting frontend functionality with backend API endpoints. I verified that application data was stored and retrieved from MongoDB.

5. **Debugging and Validation:** Used Code0 assistance to investigate errors and improve validation and error handling. I independently tested successful and unsuccessful API requests using Postman.

### What I Independently Verified

- Backend server startup.
- MongoDB Atlas connection.
- API request and response status codes.
- Application creation, retrieval, updating, and deletion.
- Frontend and backend communication.
- Git commits and GitHub updates.

Code0 was used as a development assistant. I reviewed and tested the implementation to understand how each component works.

## 10. GitHub Repository

**Repository:** https://github.com/KAVYA-D05/CampusConnect

The repository is public and contains the project source code and documentation.

## 11. Demonstration

The application can be demonstrated locally by following the setup and run instructions above.

Screenshots or a recorded demonstration can be added here when available.

## 12. Future Enhancements

- Student authentication and login.
- Individual student dashboards.
- Application statistics and visual analytics.
- Email reminders for application deadlines.
- Deployment to a cloud hosting platform.

## 13. Author

**Kavya D**

B.Tech – Agricultural Engineering

GitHub: https://github.com/KAVYA-D05