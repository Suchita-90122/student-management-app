\# Student Management System



A full-stack web application to manage student records.



\## Features

\- Add and register students

\- View student records

\- Edit student details

\- Delete student records

\- Search by name, email, and course

\- Dashboard statistics

\- Form validation



\## Technology Stack



\*\*Frontend:\*\* React, Vite, CSS



\*\*Backend:\*\* Node.js, Express.js, REST API



\*\*Database:\*\* SQLite using sql.js



\## Project Setup



\### Frontend

```bash

npm install

npm run dev

```



\### Backend

Open another terminal:

```bash

cd server

npm install

npm start

```



Frontend: http://localhost:5173



Backend: http://localhost:5000



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/health | Server health |

| GET | /api/students | View students |

| POST | /api/students | Add student |

| PUT | /api/students/:id | Update student |

| DELETE | /api/students/:id | Delete student |



\## Production Build

```bash

npm run build

```



\## Database

Student records are stored locally using SQLite.



\## Project Status

Frontend and backend implemented. Student CRUD operations and production build tested locally.



