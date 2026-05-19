package com.store.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.store.model.User;
import com.store.repository.UserRepo;
import com.store.service.UserServiceI;

@Service
public class UserServiceImpl implements UserServiceI {

    @Autowired
    private UserRepo repo;

    @Override
    public ResponseEntity<?> addUser(User user) {
        User existing = repo.findByUsername(user.getUsername());
        if (existing != null) {
            return ResponseEntity.badRequest().body("Username already exists");
        }
        repo.save(user);
        return ResponseEntity.ok("Registration successful");
    }

    @Override
    public ResponseEntity<?> login(User user) {
        User dbUser = repo.findByUsername(user.getUsername());
        if (dbUser == null) {
            return ResponseEntity.badRequest().body("Invalid username");
        }
        if (!dbUser.getPassword().equals(user.getPassword())) {
            return ResponseEntity.badRequest().body("Invalid password");
        }

        dbUser.setPassword(null); // hide password
        return ResponseEntity.ok(dbUser);
    }

    @Override
    public User loginUser(String username) {
        return repo.findByUsername(username);
    }
}
