package com.fitnesstracker.controller;
import com.fitnesstracker.dto.DashboardDto;
import com.fitnesstracker.service.DashboardService;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService service;
    public DashboardController(DashboardService service) { this.service = service; }
    @GetMapping("/{userId}") public DashboardDto get(@PathVariable Long userId) { return service.get(userId); }
}
