# Fitness Tracker Full Stack

The React frontend and Spring Boot backend are separate applications. Fitness data is stored in MySQL through XAMPP.

## How to run in VS Code

1. Install Java 17, Maven, and Node.js.
2. The backend uses an embedded H2 database by default, so no database service is required for local development. Use `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `DB_DRIVER` to connect to MySQL instead.
3. If using MySQL, start MySQL and create the `fitness_tracker_db` database in phpMyAdmin if needed.
4. Open a terminal in `FitnessTrackerBackend` and run `mvn spring-boot:run`. The API is available at `http://localhost:8080`.
5. Open a second terminal in `frontend`, run `npm install`, then run `npm run dev`. Open `http://localhost:5173`.
6. Use the profile, exercise, and workout forms. Confirm changes in phpMyAdmin and verify `GET http://localhost:8080/api/dashboard/1`.

Run the applications independently:

```powershell
# Terminal 1
Set-Location FitnessTrackerBackend
mvn spring-boot:run

# Terminal 2
Set-Location frontend
npm install
npm run dev
```

If port `8080` is already in use, run the backend on another port and point the frontend to it:

```powershell
$env:SERVER_PORT = "8081"
mvn spring-boot:run
```

Create `frontend/.env.local` with `VITE_API_URL=http://localhost:8081/api` when using the alternate port.

## Architecture

React -> Axios service layer -> REST controller -> service -> repository -> JPA/Hibernate -> MySQL.

The backend contains `entity`, `dto`, `repository`, `service`, `controller`, `exception`, and `config` packages. Hibernate creates or updates the `users`, `exercises`, `workouts`, and `progress_records` tables. Demo data is inserted only when the corresponding tables are empty. Frontend source and package files are under `frontend`.

## API testing

See `API-TESTING.md` for Postman request bodies and endpoints. See `PRESENTATION.md` for the problem statement, modules, architecture explanation, backend concepts, and trainer demo flow.

## Common errors

- **Connection refused in React:** start the backend on port 8080 and refresh the frontend.
- **Unknown database:** create `fitness_tracker_db` or verify the datasource environment variables.
- **Access denied:** set `DB_USERNAME` and `DB_PASSWORD` to the XAMPP MySQL credentials.
- **CORS error:** use `http://localhost:5173` for Vite; that origin is explicitly allowed by the backend.
- **Port in use:** stop the existing process or set `SERVER_PORT` and `VITE_API_URL` to another port as shown above.
