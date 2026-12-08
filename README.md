# SwiftParcel Courier Booking and Tracking System

**Subject:** ITUE301 - Advanced Web Development Frameworks  
**Roll Number:** 24IT011  
**Batch:** A

## Technology Stack
- React (Vite)
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Project Structure
- frontend - React application
- backend - Express API and MongoDB

## Tasks
- Task 1: React Frontend
- Task 2: Frontend-Backend Integration
- Task 3: REST API and Middleware
- Task 4: MongoDB Models and Business Logic
- Task 5: Caching and Event-Driven Architecture


## Task 2: Frontend and Backend Integration

- Configured VITE_API_URL.
- Created reusable API service.
- Implemented GET My Parcels API.
- Implemented POST Book Parcel API.
- Implemented PATCH Cancel Parcel API.
- Added loading and error handling.
- Added 401 unauthorized handling.
- Implemented client-side parcel status filtering.
- Implemented React.lazy() and Suspense for AgentPanel.

### Lazy Loading Analysis

AgentPanel is loaded only when the agent route is opened.
This reduces the JavaScript required during the initial page load.

### Production Bundle Measurement

| Measurement | Size |
|---|---|
| Initial JavaScript bundle | Add measured size |
| AgentPanel separate chunk | Add measured size |
| Total JavaScript bundle | Add measured size |