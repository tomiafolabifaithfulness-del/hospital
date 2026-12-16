# Hospital Appointment Management System

**Student name:** Tomi-Afolabi Faithfulness Ayomikun  
**Batch:** Cpism 12  
**Project title:** Hospital Appointment Management System

Clearwell is a React learning project for organizing a clinic's patient registrations and appointment bookings. It provides a dashboard, patient registration and records, and appointment booking and management.

> **Privacy notice:** This project is a learning prototype. Do not enter real patient details or confidential medical information. Records are stored in browser storage and are not protected by a secure backend.

## Features

- Dashboard with patient and appointment totals, pending and completed appointment counts, and a simple appointment overview.
- Patient registration with name, date of birth, phone number, email, gender, and home address.
- Patient list with search by patient ID.
- Appointment booking with patient name, date, time, and reason for visit.
- Appointment list with search by appointment ID.
- Appointment status updates. Available statuses are Pending, Canceled, and Completed.
- Browser `localStorage` persistence for patient and appointment records.
- Demo login screen and responsive navigation.

## Requirements

- Node.js and npm
- A modern web browser

## Getting started

From the project directory, install dependencies and start the development server:

```bash
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the development server |
| `npm test` | Runs the test suite |
| `npm run build` | Creates an optimized production build in `build/` |

## Data storage

Patient and appointment records are saved in the current browser's `localStorage`. They remain available after refreshing the app in that browser, but are not shared across browsers or devices. Clearing the browser's site data will remove them.

The login is for demonstration only. It is not secure authentication and must not be used to protect real patient information.

## Screenshots

 ![Patient registration](![alt text](patient registration.png))
 ![Appointment list](![alt text](appointment list.png))
 ![Appointment search and status filter]![alt text](appointment search and status filter.png)
 ![Appointment status update]![alt text](appointment status update.png)

## Deployment

## Current scope notes

The current appointment search is by appointment ID, and the status choices are Pending, Canceled, and Completed. The app does not currently include appointment deletion or search by patient name but by patient ID.
