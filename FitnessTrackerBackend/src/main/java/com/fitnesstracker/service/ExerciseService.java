package com.fitnesstracker.service;

import com.fitnesstracker.dto.ExerciseDto;
import com.fitnesstracker.entity.Exercise;
import com.fitnesstracker.exception.ResourceNotFoundException;
import com.fitnesstracker.repository.ExerciseRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ExerciseService {
    private final ExerciseRepository repository;
    public ExerciseService(ExerciseRepository repository) { this.repository = repository; }
    public List<ExerciseDto> all() { return repository.findAll().stream().map(this::toDto).toList(); }
    public List<ExerciseDto> search(String name) { return repository.findByNameContainingIgnoreCase(name).stream().map(this::toDto).toList(); }
    public List<ExerciseDto> byMuscle(String group) { return repository.findByMuscleGroupIgnoreCase(group).stream().map(this::toDto).toList(); }
    public ExerciseDto get(Long id) { return toDto(find(id)); }
    public ExerciseDto create(ExerciseDto dto) { return toDto(repository.save(fromDto(dto, new Exercise()))); }
    public ExerciseDto update(Long id, ExerciseDto dto) { return toDto(repository.save(fromDto(dto, find(id)))); }
    public void delete(Long id) { repository.delete(find(id)); }
    private Exercise find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Exercise not found")); }
    private Exercise fromDto(ExerciseDto d, Exercise e) { e.setName(d.name()); e.setMuscleGroup(d.muscleGroup()); e.setDifficulty(d.difficulty()); e.setSets(d.sets()); e.setReps(d.reps()); e.setWeight(d.weight()); e.setDuration(d.duration()); e.setDescription(d.description()); e.setCompleted(Boolean.TRUE.equals(d.completed())); return e; }
    private ExerciseDto toDto(Exercise e) { return new ExerciseDto(e.getId(), e.getName(), e.getMuscleGroup(), e.getDifficulty(), e.getSets(), e.getReps(), e.getWeight(), e.getDuration(), e.getDescription(), e.isCompleted()); }
}
