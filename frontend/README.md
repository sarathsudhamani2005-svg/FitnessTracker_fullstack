# Fitness Tracker Frontend

React/Vite frontend for the Fitness Tracker application.

## Run

```powershell
npm install
npm run dev
```

The development server runs at `http://localhost:5173` and proxies `/api` requests to the Spring Boot backend at `http://localhost:8080`.

To use another backend port, create `.env.local`:

```text
VITE_API_URL=http://localhost:8081/api
```
