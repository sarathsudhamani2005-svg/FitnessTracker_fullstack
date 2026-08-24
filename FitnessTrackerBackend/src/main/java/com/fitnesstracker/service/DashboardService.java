package com.fitnesstracker.service;

import com.fitnesstracker.dto.DashboardDto;
import com.fitnesstracker.dto.WorkoutDto;
import com.fitnesstracker.entity.FitnessUser;
import com.fitnesstracker.entity.Workout;
import com.fitnesstracker.exception.ResourceNotFoundException;
import com.fitnesstracker.repository.UserRepository;
import com.fitnesstracker.repository.WorkoutRepository;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class DashboardService {
    private final UserRepository users; private final WorkoutRepository workouts; private final WorkoutService workoutService;
    public DashboardService(UserRepository users, WorkoutRepository workouts, WorkoutService workoutService) { this.users = users; this.workouts = workouts; this.workoutService = workoutService; }
    public DashboardDto get(Long userId) {
        FitnessUser user = users.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        List<Workout> list = workouts.findByUserIdOrderByWorkoutDateDesc(userId);
        int calories = list.stream().mapToInt(Workout::getCalories).sum(); int duration = list.stream().mapToInt(Workout::getDuration).sum();
        int weekly = (int) list.stream().filter(w -> !w.getWorkoutDate().isBefore(LocalDate.now().minusDays(6))).count();
        List<WorkoutDto> recent = list.stream().limit(5).map(workoutService::toDto).toList();
        return new DashboardDto(list.size(), (int) list.stream().filter(Workout::isCompleted).count(), calories, user.getWeight(), duration, weekly, recent);
    }
}
