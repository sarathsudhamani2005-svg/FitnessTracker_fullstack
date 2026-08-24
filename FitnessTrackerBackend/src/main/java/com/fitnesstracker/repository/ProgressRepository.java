package com.fitnesstracker.repository;
import com.fitnesstracker.entity.ProgressRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ProgressRepository extends JpaRepository<ProgressRecord, Long> {
    List<ProgressRecord> findByUserIdOrderByRecordDateDesc(Long userId);
}
