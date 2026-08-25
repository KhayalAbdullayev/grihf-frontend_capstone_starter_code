# StayHealthy Medical Appointment Booking

A modern React.js frontend application for booking medical appointments online.

## Project Name
StayHealthy Medical Appointment Booking

## Features
- User registration and authentication
- Doctor search and filtering by specialty
- Appointment booking with date and time selection
- Instant consultation booking
- Review and rating system
- User profile management
- Appointment reminders and notifications

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```
The application will open in your browser at http://localhost:3000

3. Build for production:
```bash
npm run build
```
This creates an optimized production build in the `build` folder.

## Project Structure

```
public/
  ├── index.html                  # SEO meta tags
  └── patient_report.pdf          # Sample patient report
src/
  ├── components/
  │   ├── Navbar/Navbar.jsx       # Navigation with logout
  │   ├── Sign_Up/Sign_Up.jsx     # Registration form
  │   ├── Login/Login.jsx         # Login form
  │   ├── Notification/Notification.jsx
  │   ├── FindDoctorSearch/FindDoctorSearch.jsx
  │   ├── DoctorCard/DoctorCard.jsx
  │   ├── AppointmentForm/AppointmentForm.jsx
  │   ├── AppointmentFormIC/AppointmentFormIC.jsx
  │   ├── GiveReviews/GiveReviews.jsx
  │   └── ProfileCard/ProfileCard.jsx
  ├── App.jsx                     # Routes and notification integration
  └── index.js
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Backend Integration

This frontend expects a backend API with the following endpoints:
- POST `/api/register` - User registration
- POST `/api/login` - User authentication
- GET `/api/doctors` - Fetch doctors list
- POST `/api/appointments` - Book appointment
- DELETE `/api/appointments/:id` - Cancel appointment
- POST `/api/reviews` - Submit review

Update the API base URL in the component files to match your backend configuration.
