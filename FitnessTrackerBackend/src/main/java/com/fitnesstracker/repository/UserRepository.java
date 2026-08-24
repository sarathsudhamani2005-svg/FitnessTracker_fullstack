package com.fitnesstracker.repository;
import com.fitnesstracker.entity.FitnessUser;
import org.springframework.data.jpa.repository.JpaRepository;
public interface UserRepository extends JpaRepository<FitnessUser, Long> { }
