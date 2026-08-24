package com.fitnesstracker.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
public record ExerciseDto(Long id, @NotBlank(message = "Exercise name is required") String name, @NotBlank String muscleGroup, @NotBlank String difficulty, @NotNull @Positive Integer sets, @NotNull @Positive Integer reps, @PositiveOrZero BigDecimal weight, @Positive Integer duration, @NotBlank String description, Boolean completed) { }
