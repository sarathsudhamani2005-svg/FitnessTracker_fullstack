package com.fitnesstracker.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "exercises", indexes = @Index(name = "idx_exercise_muscle_group", columnList = "muscle_group"))
public class Exercise {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String name;
    @Column(name = "muscle_group", nullable = false) private String muscleGroup;
    @Column(nullable = false) private String difficulty;
    @Column(nullable = false) private Integer sets;
    @Column(nullable = false) private Integer reps;
    private BigDecimal weight;
    private Integer duration;
    @Column(nullable = false, length = 1000) private String description;
    @Column(nullable = false) private boolean completed;

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String value) { name = value; }
    public String getMuscleGroup() { return muscleGroup; }
    public void setMuscleGroup(String value) { muscleGroup = value; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String value) { difficulty = value; }
    public Integer getSets() { return sets; }
    public void setSets(Integer value) { sets = value; }
    public Integer getReps() { return reps; }
    public void setReps(Integer value) { reps = value; }
    public BigDecimal getWeight() { return weight; }
    public void setWeight(BigDecimal value) { weight = value; }
    public Integer getDuration() { return duration; }
    public void setDuration(Integer value) { duration = value; }
    public String getDescription() { return description; }
    public void setDescription(String value) { description = value; }
    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean value) { completed = value; }
}
