# 🏥 Vaidrya – Healthcare & Appointment Booking Platform

**Vaidrya** is a modern healthcare and appointment booking web application designed to make healthcare services more accessible and convenient. The platform provides users with an easy way to explore healthcare services, connect with doctors, and manage their appointments through a single interface.

The main idea behind building Vaidrya was to create a user-friendly platform where patients can manage their healthcare appointments without going through complicated booking procedures.

I developed this project using the **MERN Stack**, along with modern tools and technologies for authentication, payment processing, and cloud-based media management.

---

## ✨ Key Features

### 👤 User Authentication & Account Management
- Secure user authentication and authorization using Clerk.
- User registration and login functionality.
- Protected pages to ensure only authenticated users can access certain features.
- User-specific appointment management.

### 🩺 Doctor Appointment Booking
- Browse available doctors and their details.
- Explore doctor-related information.
- Book appointments with doctors.
- Manage and view booked doctor appointments.
- Separate handling of doctor appointments and service appointments.

### 🏥 Healthcare Services
- Explore different healthcare services available on the platform.
- View service-related information and details.
- Book healthcare services based on availability.
- Manage service bookings through the appointment section.

### 💳 Online Payment Integration
- Integrated Stripe for handling online payments.
- Secure payment processing.
- Backend payment verification and appointment-related payment handling.

### 📅 Appointment Management
- View booked appointments in one place.
- Fetch appointments based on the authenticated user.
- Maintain separate records for doctor and service appointments.
- Backend integration for retrieving appointment information.

### ☁️ Cloud-Based Image Management
- Integrated Cloudinary for image storage and management.
- Upload and manage healthcare-related images.
- Efficient handling of image resources.

### 📱 Responsive User Interface
- Clean and user-friendly interface.
- Responsive layouts for different screen sizes.
- Easy navigation between different sections.
- Designed to provide a smooth experience across devices.

---

## 🛠️ Technologies Used

I used the following technologies while developing this project:

### Frontend
- **React.js** – Building reusable UI components and interactive interfaces.
- **Vite** – Fast frontend development and build tooling.
- **JavaScript (ES6+)** – Implementing application logic and functionality.
- **Bootstrap / CSS** – Styling and responsive layouts.
- **Axios** – Handling API requests and communication with the backend.
- **Clerk** – User authentication and session management.

### Backend
- **Node.js** – JavaScript runtime environment.
- **Express.js** – Creating RESTful APIs and managing server-side operations.
- **MongoDB** – Storing application data.
- **Mongoose** – Managing MongoDB schemas and database operations.
- **Clerk Express** – Handling authentication on the backend.
- **Stripe** – Online payment integration.
- **Cloudinary** – Cloud-based image upload and storage.

### Development Tools
- Git & GitHub
- Visual Studio Code
- Postman
- MongoDB
- Vercel

---

## 🏗️ Project Architecture

Vaidrya follows a client-server architecture where the React frontend communicates with the Express backend through REST APIs.

The backend handles authentication verification, database operations, appointment management, and payment-related processes.

```text
                 VAIDRYA
                    |
          ---------------------
          |                   |
       FRONTEND             BACKEND
          |                   |
       React.js            Node.js
          |                   |
         Vite              Express.js
          |                   |
       Axios API           REST APIs
          |                   |
          |          -------------------
          |          |        |        |
          |       MongoDB   Clerk    Stripe
          |          |
          |       Mongoose
          |                   |
          |               Cloudinary
          |                   |
          -------- API --------
```

---

## 📂 Project Structure

The project is organized into separate frontend and backend directories to maintain a clean and manageable codebase.

```text
Vaidrya/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── README.md
```

*Note: The structure above represents the general organization of the application. Actual folders may differ depending on the implementation.*

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Vaidrya
```

### 3. Setup the Frontend

```bash
cd frontend
npm install
npm run dev
```

### 4. Setup the Backend

Open another terminal:

```bash
cd backend
npm install
npm start
```

### 5. Configure Environment Variables

Create the appropriate `.env` files in the frontend and backend directories.

Configure the required credentials for:

- MongoDB connection.
- Clerk authentication.
- Stripe payment integration.
- Cloudinary image management.
- Backend API URL.

Make sure to use your own API keys and credentials. Do not upload secret keys to GitHub.

---

## 🔄 How the Application Works

1. Users visit the Vaidrya platform and authenticate using the available login functionality.
2. After authentication, users can explore the healthcare services and doctor-related information.
3. Users can select their preferred doctor or healthcare service.
4. The selected appointment information is processed through the backend APIs.
5. Payment-related operations are handled through Stripe integration.
6. Appointment information is stored in MongoDB.
7. Users can access their appointment details through the appointment management section.

---

## 🎯 What I Learned From This Project

Working on Vaidrya helped me improve my practical understanding of full-stack web development.

Some of the important things I worked on include:

- Developing a complete frontend and backend application using the MERN Stack.
- Building and integrating REST APIs.
- Working with MongoDB schemas and database operations.
- Implementing authentication and protected routes using Clerk.
- Integrating Stripe for payment processing.
- Managing cloud-based images using Cloudinary.
- Handling API responses and asynchronous operations using Axios.
- Managing different types of appointments separately.
- Debugging frontend and backend integration issues.
- Understanding how different parts of a full-stack application communicate with each other.

---

## 🚀 Future Improvements

There are several improvements that can make Vaidrya even more useful:

- Real-time appointment availability updates.
- Email and SMS appointment notifications.
- Doctor dashboard for managing appointments.
- Appointment cancellation and rescheduling.
- Improved payment history and transaction management.
- Advanced search and filtering options.
- Enhanced user profile and medical history management.

---

## 👩‍💻 Developed By

**Vaishnavi Kawale**

Full Stack MERN Developer

- GitHub: https://github.com/vais2004
- Portfolio: https://vaishhh-kawale.vercel.app/

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!

**Thank you for visiting Vaidrya! ❤️**
