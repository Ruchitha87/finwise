package com.finwise.finwise.controller;

import com.finwise.finwise.dto.RegisterRequest;
import com.finwise.finwise.dto.LoginRequest;
import com.finwise.finwise.entity.User;
import com.finwise.finwise.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {

        return authService.register(request);
    }
    @PostMapping("/login")
    public String login(
            @RequestBody LoginRequest request) {

        return authService.login(request);
    }
}
