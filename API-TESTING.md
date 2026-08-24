# REST API testing

Base URL: `http://localhost:8080`

Use `Content-Type: application/json` for POST and PUT requests.

## User

`GET /api/users/1`

`POST /api/users`
```json
{"name":"Jamie Lee","email":"jamie@example.com","age":30,"height":170,"weight":68,"goal":"Strength"}
```

`PUT /api/users/1`
```json
{"name":"Alex Morgan","email":"alex.morgan@example.com","age":29,"height":176,"weight":71,"goal":"Muscle Gain"}
```

`DELETE /api/users/1`

## Exercise

`GET /api/exercises`, `GET /api/exercises/search?name=press`, and `GET /api/exercises/muscle/Chest`

`POST /api/exercises`
```json
{"name":"Incline Press","muscleGroup":"Chest","difficulty":"Intermediate","sets":3,"reps":10,"weight":40,"duration":20,"description":"Controlled incline pressing.","completed":false}
```

Use `PUT /api/exercises/{id}` with the same fields and `DELETE /api/exercises/{id}`.

## Workout

`POST /api/workouts`
```json
{"title":"Upper Body Blast","details":"Chest and shoulders","calories":420,"duration":45,"completed":false,"userId":1}
```

Use `GET /api/workouts`, `GET /api/workouts/user/1`, `PUT /api/workouts/{id}`, and `DELETE /api/workouts/{id}`.

## Progress and dashboard

`POST /api/progress`
```json
{"userId":1,"weight":71.5,"caloriesBurned":420,"workoutCount":1}
```

Use `GET /api/progress/user/1`, `PUT /api/progress/{id}`, `DELETE /api/progress/{id}`, and `GET /api/dashboard/1`.
