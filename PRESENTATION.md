# Fitness Tracker - Full Stack Fitness Management System

## Purpose

The application replaces manual workout, exercise, calorie, and progress tracking with a single React interface backed by persistent MySQL data.

## Architecture

React JS -> Axios -> Spring Boot REST Controller -> Service -> Repository -> JPA/Hibernate -> MySQL through XAMPP.

## Modules

Dashboard, Profile, Exercise Library, Workout Planner, Progress Tracking, REST API, and database management.

## Concepts to explain

Spring Boot configures the application. Controllers expose REST endpoints. Services contain business rules and mapping. Repositories access MySQL through Spring Data JPA. Entities describe tables, DTOs define safe API payloads, Hibernate performs ORM, validation protects inputs, exception advice returns consistent errors, and CORS permits the React origin.

## Demo flow

1. Start Apache/MySQL in XAMPP and create `fitness_tracker_db`.
2. Start the backend with `mvn spring-boot:run`.
3. Open a second terminal in `frontend` and start the frontend with `npm run dev`.
4. Update the profile, add an exercise, add and complete a workout, and inspect dashboard/progress values.
5. Verify rows in phpMyAdmin and demonstrate GET, POST, PUT, and DELETE requests in Postman.
