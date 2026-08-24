package com.fitnesstracker.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "workouts", indexes = @Index(name = "idx_workout_user_date", columnList = "user_id, workout_date"))
public class Workout {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String title;
    @Column(length = 1000) private String details;
    @Column(nullable = false) private Integer calories;
    @Column(nullable = false) private Integer duration;
    @Column(nullable = false) private boolean completed;
    @Column(name = "workout_date", nullable = false) private LocalDate workoutDate;
    private String notes;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "user_id", nullable = false) private FitnessUser user;

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String v) { title = v; }
    public String getDetails() { return details; }
    public void setDetails(String v) { details = v; }
    public Integer getCalories() { return calories; }
    public void setCalories(Integer v) { calories = v; }
    public Integer getDuration() { return duration; }
    public void setDuration(Integer v) { duration = v; }
    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean v) { completed = v; }
    public LocalDate getWorkoutDate() { return workoutDate; }
    public void setWorkoutDate(LocalDate v) { workoutDate = v; }
    public String getNotes() { return notes; }
    public void setNotes(String v) { notes = v; }
    public FitnessUser getUser() { return user; }
    public void setUser(FitnessUser v) { user = v; }
}
