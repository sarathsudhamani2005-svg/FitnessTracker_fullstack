package com.fitnesstracker.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> notFound(ResourceNotFoundException ex) { return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new ApiError(ex.getMessage(), 404, LocalDateTime.now())); }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> validation(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream().map(FieldError::getDefaultMessage).collect(Collectors.joining(", "));
        return ResponseEntity.badRequest().body(new ApiError(message, 400, LocalDateTime.now()));
    }
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> general(Exception ex) { return ResponseEntity.status(500).body(new ApiError("An unexpected server error occurred", 500, LocalDateTime.now())); }
    public record ApiError(String message, int status, LocalDateTime timestamp) { }
}
