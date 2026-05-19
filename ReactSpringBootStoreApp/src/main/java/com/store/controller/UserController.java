package com.store.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.store.model.User;
import com.store.service.UserServiceI;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin("*")
@RestController
public class UserController {

    @Autowired
    private UserServiceI usi;

    // ================= REGISTER API =====================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            return usi.addUser(user);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Registration failed", "error", e.getMessage()));
        }
    }

    // ================= LOGIN API =========================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginReq) {

        // Call correctly implemented login() method from service
        User user = usi.loginUser(loginReq.getUsername());

        if (user == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "User not found"));
        }

        if (!user.getPassword().equals(loginReq.getPassword())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Incorrect password"));
        }

        if (!user.getUserType().equalsIgnoreCase(loginReq.getUserType())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Invalid user type"));
        }

        // SUCCESS RESPONSE
        Map<String, Object> userData = new HashMap<>();
        userData.put("id", user.getId());
        userData.put("username", user.getUsername());
        userData.put("userType", user.getUserType());

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("user", userData);

        return ResponseEntity.ok(response);
    }
}
