package com.fitnesstracker.service;

import com.fitnesstracker.dto.UserDto;
import com.fitnesstracker.entity.FitnessUser;
import com.fitnesstracker.exception.ResourceNotFoundException;
import com.fitnesstracker.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository repository;
    public UserService(UserRepository repository) { this.repository = repository; }
    public UserDto get(Long id) { return toDto(find(id)); }
    public UserDto create(UserDto dto) { return toDto(repository.save(fromDto(dto, new FitnessUser()))); }
    public UserDto update(Long id, UserDto dto) { return toDto(repository.save(fromDto(dto, find(id)))); }
    public void delete(Long id) { repository.delete(find(id)); }
    private FitnessUser find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
    private FitnessUser fromDto(UserDto d, FitnessUser u) { u.setName(d.name()); u.setEmail(d.email()); u.setAge(d.age()); u.setHeight(d.height()); u.setWeight(d.weight()); u.setGoal(d.goal()); return u; }
    public UserDto toDto(FitnessUser u) { return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getAge(), u.getHeight(), u.getWeight(), u.getGoal()); }
}
