package com.fitnesstracker.dto;
import java.math.BigDecimal;
import java.util.List;
public record DashboardDto(int totalWorkouts, int completedWorkouts, int totalCalories, BigDecimal currentWeight, int totalDuration, int weeklyWorkouts, List<WorkoutDto> recentWorkouts) { }
