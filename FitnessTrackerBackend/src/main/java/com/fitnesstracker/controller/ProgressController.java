package com.fitnesstracker.controller;
import com.fitnesstracker.dto.ProgressDto;
import com.fitnesstracker.service.ProgressService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/progress")
public class ProgressController {
    private final ProgressService service;
    public ProgressController(ProgressService service) { this.service = service; }
    @GetMapping("/user/{userId}") public List<ProgressDto> byUser(@PathVariable Long userId) { return service.byUser(userId); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public ProgressDto create(@Valid @RequestBody ProgressDto dto) { return service.create(dto); }
    @PutMapping("/{id}") public ProgressDto update(@PathVariable Long id, @Valid @RequestBody ProgressDto dto) { return service.update(id, dto); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
