package com.finwise.finwise.controller;

import com.finwise.finwise.dto.HealthScoreResponse;
import com.finwise.finwise.service.HealthService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    private final HealthService healthService;

    public HealthController(HealthService healthService) {
        this.healthService = healthService;
    }

    @GetMapping("/api/health-score")
    public HealthScoreResponse getHealthScore() {

        return healthService.calculateHealthScore();

    }

}
