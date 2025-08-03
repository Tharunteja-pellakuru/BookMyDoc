# BookMyDoc – Healthcare Appointment Booking Interface

BookMyDoc is a responsive web application built with React.js that allows users to:

View doctors by specialty

Explore detailed profiles

Book appointments based on doctor availability

Manage bookings from the "My Appointments" section

# 🔧 Features

Responsive UI (Mobile to Desktop)

Login using mock data or sign up with custom credentials

View top doctors with their specialties, experience, and availability

Check availability based on selected date and time

Book and cancel appointments

Context API for global appointment state

LocalStorage-based user registration and appointment persistence

# 🛠️ Tech Stack

Frontend: React.js, Tailwind CSS

State Management: React Context API

Routing: React Router

Mock Data: Static JSON

Auth: Cookie-based context or localStorage mock logic

# 🚀 Getting Started

Clone the Repository
Run:
git clone https://github.com/your-username/bookmydoc.git
cd bookmydoc

Install Dependencies
Run:
npm install

Start the App
Run:
npm run dev
App runs at: http://localhost:5173

# 👤 Login with Mock Users

You can login using mock data from src/data/mockUsers.js. Example users:

Name: John Doe  
Email: john@example.com  
Password: 123456  
Another user:

You can also add more mock users to the mockUsers file.

# 📝 Sign Up as a New User

Navigate to /signup or click "Sign Up"

Enter your name, email, password, and confirm password

Your account will be saved to localStorage

After signup, log in via /login

# 📅 Booking an Appointment

Go to Home Page or Find Doctors section

Click on a doctor to view their profile

View their available days and timings

Enter your name, date, and time in the form

Click "Confirm Appointment"

You’ll see it listed in the "My Appointments" tab

# 📂 Folder Structure Overview

src/
│
├── components/ # DoctorCard, ImageCarousel, Navbar, Footer, etc.
├── context/ # AuthContext, AppointmentContext
├── data/ # mockUsers.js, doctors.js
├── pages/ # LoginPage, SignupPage, HomePage, DoctorProfile, etc.
├── App.jsx # Main routing setup
└── main.jsx # React entry point
🌐 Explore All Features

# Feature Route

Home /
View Doctors /
Doctor Profile & Booking /doctor/:id
My Appointments /appointments
Login /login
Sign Up /signup
About Us /about

# 🧪 Testing Tips

Try booking on a day the doctor is unavailable

Try booking outside of doctor’s working hours

Cancel a booked appointment

Refresh the page to check appointment persistence

Try signing up with the same email again (should show alert)

# 📧 Contact

If you need support, email:
support@bookmydoc.com

📜 License

This project is built for educational and demonstration purposes only.
