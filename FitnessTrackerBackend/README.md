# Fitness Tracker Backend

Spring Boot REST API for the React Fitness Tracker frontend.

## Database

The backend uses a file-based H2 database at `./data/fitness_tracker_db` by default, so it can run without MySQL. To use MySQL, set the connection variables before starting the application:

```sql
CREATE DATABASE fitness_tracker_db;
```

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/fitness_tracker_db?createDatabaseIfNotExist=true&serverTimezone=UTC"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = ""
$env:DB_DRIVER = "com.mysql.cj.jdbc.Driver"
```

The schema is created or updated automatically by Hibernate.

## Run

```powershell
mvn spring-boot:run
```

The API runs on `http://localhost:8080`. Tables are created by Hibernate and the demo user/exercises are inserted only when their tables are empty.

## Tables

- `users`: profile information
- `exercises`: exercise library and UI completion state
- `workouts`: user workout history
- `progress_records`: dated weight and activity snapshots

The React app in `../frontend` uses the API through `src/services/api.js`; it expects the demo user to have id `1` after a fresh database setup.
