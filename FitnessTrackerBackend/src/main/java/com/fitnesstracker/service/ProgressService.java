package com.fitnesstracker.service;

import com.fitnesstracker.dto.ProgressDto;
import com.fitnesstracker.entity.FitnessUser;
import com.fitnesstracker.entity.ProgressRecord;
import com.fitnesstracker.exception.ResourceNotFoundException;
import com.fitnesstracker.repository.ProgressRepository;
import com.fitnesstracker.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class ProgressService {
    private final ProgressRepository repository; private final UserRepository users;
    public ProgressService(ProgressRepository repository, UserRepository users) { this.repository = repository; this.users = users; }
    public List<ProgressDto> byUser(Long userId) { requireUser(userId); return repository.findByUserIdOrderByRecordDateDesc(userId).stream().map(this::toDto).toList(); }
    public ProgressDto create(ProgressDto dto) { return toDto(repository.save(fromDto(dto, new ProgressRecord()))); }
    public ProgressDto update(Long id, ProgressDto dto) { return toDto(repository.save(fromDto(dto, find(id)))); }
    public void delete(Long id) { repository.delete(find(id)); }
    private ProgressRecord find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Progress record not found")); }
    private FitnessUser requireUser(Long id) { return users.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
    private ProgressRecord fromDto(ProgressDto d, ProgressRecord p) { p.setUser(requireUser(d.userId())); p.setRecordDate(d.recordDate() == null ? LocalDate.now() : d.recordDate()); p.setWeight(d.weight()); p.setCaloriesBurned(d.caloriesBurned()); p.setWorkoutCount(d.workoutCount()); return p; }
    private ProgressDto toDto(ProgressRecord p) { return new ProgressDto(p.getId(), p.getUser().getId(), p.getRecordDate(), p.getWeight(), p.getCaloriesBurned(), p.getWorkoutCount()); }
}
