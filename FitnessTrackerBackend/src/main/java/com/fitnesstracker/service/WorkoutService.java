package com.fitnesstracker.service;

import com.fitnesstracker.dto.WorkoutDto;
import com.fitnesstracker.entity.FitnessUser;
import com.fitnesstracker.entity.Workout;
import com.fitnesstracker.exception.ResourceNotFoundException;
import com.fitnesstracker.repository.UserRepository;
import com.fitnesstracker.repository.WorkoutRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class WorkoutService {
    private final WorkoutRepository repository; private final UserRepository users;
    public WorkoutService(WorkoutRepository repository, UserRepository users) { this.repository = repository; this.users = users; }
    public List<WorkoutDto> all() { return repository.findAll().stream().map(this::toDto).toList(); }
    public List<WorkoutDto> byUser(Long userId) { requireUser(userId); return repository.findByUserIdOrderByWorkoutDateDesc(userId).stream().map(this::toDto).toList(); }
    public WorkoutDto get(Long id) { return toDto(find(id)); }
    public WorkoutDto create(WorkoutDto dto) { return toDto(repository.save(fromDto(dto, new Workout()))); }
    public WorkoutDto update(Long id, WorkoutDto dto) { return toDto(repository.save(fromDto(dto, find(id)))); }
    public void delete(Long id) { repository.delete(find(id)); }
    private Workout find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Workout not found")); }
    private FitnessUser requireUser(Long id) { return users.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
    private Workout fromDto(WorkoutDto d, Workout w) { w.setTitle(d.title()); w.setDetails(d.details()); w.setCalories(d.calories()); w.setDuration(d.duration()); w.setCompleted(Boolean.TRUE.equals(d.completed())); w.setWorkoutDate(d.workoutDate() == null ? LocalDate.now() : d.workoutDate()); w.setNotes(d.notes()); w.setUser(requireUser(d.userId())); return w; }
    public WorkoutDto toDto(Workout w) { return new WorkoutDto(w.getId(), w.getTitle(), w.getDetails(), w.getCalories(), w.getDuration(), w.isCompleted(), w.getWorkoutDate(), w.getNotes(), w.getUser().getId()); }
}
