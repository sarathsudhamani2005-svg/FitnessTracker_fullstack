package com.fitnesstracker.config;

import com.fitnesstracker.entity.Exercise;
import com.fitnesstracker.entity.FitnessUser;
import com.fitnesstracker.repository.ExerciseRepository;
import com.fitnesstracker.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.math.BigDecimal;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(UserRepository users, ExerciseRepository exercises) {
        return args -> {
            if (users.count() == 0) { FitnessUser user = new FitnessUser(); user.setName("Alex Morgan"); user.setEmail("alex.morgan@example.com"); user.setAge(28); user.setHeight(new BigDecimal("176")); user.setWeight(new BigDecimal("72")); user.setGoal("Muscle Gain"); users.save(user); }
            if (exercises.count() == 0) {
                add(exercises, "Barbell Bench Press", "Chest", "Intermediate", 4, 8, "Build upper-body strength with controlled pressing movements.");
                add(exercises, "Pull-Up", "Back", "Advanced", 4, 10, "Excellent for developing back width and upper-body pulling strength.");
                add(exercises, "Dumbbell Shoulder Press", "Shoulders", "Intermediate", 3, 12, "Targets the deltoids and improves pressing stability.");
                add(exercises, "Barbell Curl", "Biceps", "Beginner", 3, 10, "Focuses on biceps strength and arm hypertrophy.");
                add(exercises, "Skull Crusher", "Triceps", "Intermediate", 3, 12, "A great isolation move for triceps extension and strength.");
                add(exercises, "Back Squat", "Legs", "Advanced", 5, 6, "Main compound lift for leg power, glutes, and core engagement.");
                add(exercises, "Cable Crunch", "Abs", "Beginner", 3, 15, "Targets the abdominal muscles with controlled tension.");
            }
        };
    }
    private void add(ExerciseRepository repository, String name, String group, String difficulty, int sets, int reps, String description) { Exercise e = new Exercise(); e.setName(name); e.setMuscleGroup(group); e.setDifficulty(difficulty); e.setSets(sets); e.setReps(reps); e.setDescription(description); e.setWeight(BigDecimal.ZERO); e.setDuration(20); repository.save(e); }
}
