package com.fitnesstracker.controller;
import com.fitnesstracker.dto.ExerciseDto;
import com.fitnesstracker.service.ExerciseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/exercises")
public class ExerciseController {
    private final ExerciseService service;
    public ExerciseController(ExerciseService service) { this.service = service; }
    @GetMapping public List<ExerciseDto> all() { return service.all(); }
    @GetMapping("/{id}") public ExerciseDto get(@PathVariable Long id) { return service.get(id); }
    @GetMapping("/search") public List<ExerciseDto> search(@RequestParam String name) { return service.search(name); }
    @GetMapping("/muscle/{muscleGroup}") public List<ExerciseDto> byMuscle(@PathVariable String muscleGroup) { return service.byMuscle(muscleGroup); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public ExerciseDto create(@Valid @RequestBody ExerciseDto dto) { return service.create(dto); }
    @PutMapping("/{id}") public ExerciseDto update(@PathVariable Long id, @Valid @RequestBody ExerciseDto dto) { return service.update(id, dto); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
