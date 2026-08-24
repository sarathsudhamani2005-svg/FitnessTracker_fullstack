package com.fitnesstracker.dto;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
public record WorkoutDto(Long id, @NotBlank(message = "Workout title is required") String title, String details, @NotNull @PositiveOrZero Integer calories, @NotNull @Positive Integer duration, Boolean completed, LocalDate workoutDate, String notes, @NotNull Long userId) { }
