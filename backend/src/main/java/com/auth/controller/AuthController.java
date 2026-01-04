package com.auth.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {

    @GetMapping("/user")
    public Map<String, Object> getUserInfo(@AuthenticationPrincipal OAuth2User principal) {
        if (principal == null) {
            return Collections.singletonMap("error", "Not authenticated");
        }
        
        return Map.of(
            "name", principal.getAttribute("name"),
            "email", principal.getAttribute("email"),
            "preferred_username", principal.getAttribute("preferred_username"),
            "roles", principal.getAuthorities().toString()
        );
    }

    @GetMapping("/public/hello")
    public String publicEndpoint() {
        return "Hello from public endpoint!";
    }

    @GetMapping("/secure/data")
    public String secureEndpoint() {
        return "This is protected data!";
    }
}