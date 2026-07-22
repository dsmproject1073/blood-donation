package com.lifelink.controller;

import com.lifelink.dto.response.ApiResponse;
import com.lifelink.entity.User;
import com.lifelink.repository.*;
import com.lifelink.service.BloodRequestService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final DonorRepository donorRepository;
    private final HospitalRepository hospitalRepository;
    private final BloodRequestRepository bloodRequestRepository;
    private final BloodRequestService bloodRequestService;

    @GetMapping("/dashboard")
    @Operation(summary = "Get dashboard statistics")
    public ResponseEntity<Map<String, Long>> dashboard() {
        return ResponseEntity.ok(Map.of(
                "totalUsers", userRepository.count(),
                "totalDonors", donorRepository.count(),
                "totalHospitals", hospitalRepository.count(),
                "pendingRequests", (long) bloodRequestRepository.findByStatus("PENDING").size()
        ));
    }

    @GetMapping("/users")
    @Operation(summary = "Get all users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PutMapping("/users/{id}/toggle")
    @Operation(summary = "Toggle user active status")
    public ResponseEntity<ApiResponse> toggleUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new com.lifelink.exception.ResourceNotFoundException("User not found"));
        user.setIsActive(!user.getIsActive());
        userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.ok("User status updated"));
    }

    @GetMapping("/requests")
    @Operation(summary = "Get all blood requests")
    public ResponseEntity<?> getAllRequests() {
        return ResponseEntity.ok(bloodRequestService.getAllRequests());
    }

    @PutMapping("/requests/{id}/status")
    @Operation(summary = "Update blood request status")
    public ResponseEntity<ApiResponse> updateRequestStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        bloodRequestService.updateStatus(id, status);
        return ResponseEntity.ok(ApiResponse.ok("Request status updated to " + status));
    }
}