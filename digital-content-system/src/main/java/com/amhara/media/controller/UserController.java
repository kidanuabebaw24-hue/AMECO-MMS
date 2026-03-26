package com.amhara.media.controller;

import com.amhara.media.entity.User;
import com.amhara.media.entity.Role;
import com.amhara.media.entity.UserStatus;
import com.amhara.media.service.UserService;
import com.amhara.media.dto.RegisterDto;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class UserController {

    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody RegisterDto registerDto) {
        return ResponseEntity.ok(userService.createUser(registerDto));
    }

    @PutMapping("/{id}/role")
    public ResponseEntity<User> updateRole(@PathVariable Long id, @RequestBody Map<String, String> request) {
        Role role = Role.valueOf(request.get("role"));
        return ResponseEntity.ok(userService.updateUserRole(id, role));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<User> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        UserStatus status = UserStatus.valueOf(request.get("status"));
        return ResponseEntity.ok(userService.updateUserStatus(id, status));
    }
}
