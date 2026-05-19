package com.store.service;

import org.springframework.http.ResponseEntity;
import com.store.model.User;

public interface UserServiceI {

    // Register
    ResponseEntity<?> addUser(User user);

    // Login from controller
    ResponseEntity<?> login(User user);

    // For internal DB fetch
    User loginUser(String username);
}
