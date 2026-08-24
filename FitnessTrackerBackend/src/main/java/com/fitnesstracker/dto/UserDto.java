package com.fitnesstracker.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
public record UserDto(Long id, @NotBlank(message = "Name is required") String name, @NotBlank @Email(message = "Email must be valid") String email, @NotNull @Min(1) @Max(120) Integer age, @NotNull @Positive BigDecimal height, @NotNull @Positive BigDecimal weight, @NotBlank String goal) { }
