package com.lifelink.controller;

import com.lifelink.dto.request.DonorRequest;
import com.lifelink.dto.response.ApiResponse;
import com.lifelink.entity.Donor;
import com.lifelink.security.UserDetailsImpl;
import com.lifelink.service.DonorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donor")
@Tag(name = "Donor")
@RequiredArgsConstructor
public class DonorController {

    private final DonorService donorService;

    @PostMapping("/register")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Register donor profile")
    public ResponseEntity<ApiResponse> registerDonor(
            @AuthenticationPrincipal UserDetailsImpl user,
            @Valid @RequestBody DonorRequest req) {
        Donor donor = donorService.registerDonor(user.getId(), req);
        return ResponseEntity.ok(ApiResponse.ok("Donor profile created", donor));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Get my donor profile")
    public ResponseEntity<ApiResponse> getProfile(
            @AuthenticationPrincipal UserDetailsImpl user) {
        Donor donor = donorService.getDonorByUserId(user.getId());
        return ResponseEntity.ok(ApiResponse.ok("Profile fetched", donor));
    }

    @PutMapping("/availability")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Update availability status")
    public ResponseEntity<ApiResponse> updateAvailability(
            @AuthenticationPrincipal UserDetailsImpl user,
            @RequestParam Boolean available) {
        Donor donor = donorService.updateAvailability(user.getId(), available);
        return ResponseEntity.ok(ApiResponse.ok("Availability updated", donor));
    }

    @GetMapping("/search")
    @Operation(summary = "Search donors by blood group and city")
    public ResponseEntity<List<Donor>> searchDonors(
            @RequestParam String bloodGroup,
            @RequestParam(required = false) String city) {
        return ResponseEntity.ok(donorService.searchDonors(bloodGroup, city));
    }
}