package com.fitnesstracker.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "progress_records", indexes = @Index(name = "idx_progress_user_date", columnList = "user_id, record_date"))
public class ProgressRecord {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "user_id", nullable = false) private FitnessUser user;
    @Column(name = "record_date", nullable = false) private LocalDate recordDate;
    @Column(nullable = false) private BigDecimal weight;
    @Column(nullable = false) private Integer caloriesBurned;
    @Column(nullable = false) private Integer workoutCount;

    public Long getId() { return id; }
    public FitnessUser getUser() { return user; }
    public void setUser(FitnessUser v) { user = v; }
    public LocalDate getRecordDate() { return recordDate; }
    public void setRecordDate(LocalDate v) { recordDate = v; }
    public BigDecimal getWeight() { return weight; }
    public void setWeight(BigDecimal v) { weight = v; }
    public Integer getCaloriesBurned() { return caloriesBurned; }
    public void setCaloriesBurned(Integer v) { caloriesBurned = v; }
    public Integer getWorkoutCount() { return workoutCount; }
    public void setWorkoutCount(Integer v) { workoutCount = v; }
}
