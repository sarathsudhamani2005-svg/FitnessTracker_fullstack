package com.fitnesstracker.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
public record ProgressDto(Long id, @NotNull Long userId, LocalDate recordDate, @NotNull @Positive BigDecimal weight, @NotNull @PositiveOrZero Integer caloriesBurned, @NotNull @PositiveOrZero Integer workoutCount) { }
