package com.lifelink.controller;

import com.lifelink.dto.request.HospitalRequest;
import com.lifelink.dto.response.ApiResponse;
import com.lifelink.entity.Hospital;
import com.lifelink.security.UserDetailsImpl;
import com.lifelink.service.HospitalService;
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
@RequestMapping("/api/hospital")
@Tag(name = "Hospital")
@RequiredArgsConstructor
public class HospitalController {

    private final HospitalService hospitalService;

    @PostMapping("/register")
    @PreAuthorize("hasRole('HOSPITAL')")
    @Operation(summary = "Register hospital profile")
    public ResponseEntity<ApiResponse> registerHospital(
            @AuthenticationPrincipal UserDetailsImpl user,
            @Valid @RequestBody HospitalRequest req) {
        Hospital hospital = hospitalService.registerHospital(user.getId(), req);
        return ResponseEntity.ok(ApiResponse.ok("Hospital profile created", hospital));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('HOSPITAL')")
    @Operation(summary = "Get my hospital profile")
    public ResponseEntity<ApiResponse> getProfile(
            @AuthenticationPrincipal UserDetailsImpl user) {
        Hospital hospital = hospitalService.getHospitalByUserId(user.getId());
        return ResponseEntity.ok(ApiResponse.ok("Profile fetched", hospital));
    }

    @GetMapping("/list")
    @Operation(summary = "List all hospitals (for donors/receivers to pick from)")
    public ResponseEntity<List<Hospital>> listHospitals() {
        return ResponseEntity.ok(hospitalService.getAllHospitals());
    }
}
