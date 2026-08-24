package com.fitnesstracker.controller;
import com.fitnesstracker.dto.WorkoutDto;
import com.fitnesstracker.service.WorkoutService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/workouts")
public class WorkoutController {
    private final WorkoutService service;
    public WorkoutController(WorkoutService service) { this.service = service; }
    @GetMapping public List<WorkoutDto> all() { return service.all(); }
    @GetMapping("/{id}") public WorkoutDto get(@PathVariable Long id) { return service.get(id); }
    @GetMapping("/user/{userId}") public List<WorkoutDto> byUser(@PathVariable Long userId) { return service.byUser(userId); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public WorkoutDto create(@Valid @RequestBody WorkoutDto dto) { return service.create(dto); }
    @PutMapping("/{id}") public WorkoutDto update(@PathVariable Long id, @Valid @RequestBody WorkoutDto dto) { return service.update(id, dto); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
