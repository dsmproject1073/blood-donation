package com.lifelink.controller;

import com.lifelink.dto.request.BloodRequestDto;
import com.lifelink.dto.response.ApiResponse;
import com.lifelink.entity.BloodRequest;
import com.lifelink.security.UserDetailsImpl;
import com.lifelink.service.BloodInventoryService;
import com.lifelink.service.BloodRequestService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/blood")
@Tag(name = "Blood")
@RequiredArgsConstructor
public class BloodController {

    private final BloodInventoryService inventoryService;
    private final BloodRequestService requestService;

    @GetMapping("/search")
    @Operation(summary = "Search blood availability by blood group")
    public ResponseEntity<List<String>> search(@RequestParam String bloodGroup) {
        return ResponseEntity.ok(
                inventoryService.searchByBloodGroup(bloodGroup)
        );
    }

    @PostMapping("/request")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Create blood request")
    public ResponseEntity<ApiResponse> createRequest(
            @AuthenticationPrincipal UserDetailsImpl user,
            @Valid @RequestBody BloodRequestDto dto) {

        BloodRequest request =
                requestService.createRequest(user.getId(), dto);

        return ResponseEntity.ok(
                ApiResponse.ok("Blood request created", request)
        );
    }

    @GetMapping("/my-requests")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Get my blood requests")
    public ResponseEntity<List<BloodRequest>> myRequests(
            @AuthenticationPrincipal UserDetailsImpl user) {

        return ResponseEntity.ok(
                requestService.getMyRequests(user.getId())
        );
    }

    @PostMapping("/inventory/add")
    @PreAuthorize("hasRole('HOSPITAL') or hasRole('ADMIN')")
    @Operation(summary = "Add blood to inventory")
    public ResponseEntity<ApiResponse> addInventory(
            @RequestParam Long hospitalId,
            @RequestParam String bloodGroup,
            @RequestParam Integer units,
            @RequestParam(required = false) String expiryDate) {

        LocalDate expiry =
                expiryDate != null ? LocalDate.parse(expiryDate) : null;

        String result =
                inventoryService.addOrUpdateStock(
                        hospitalId,
                        bloodGroup,
                        units,
                        expiry
                );

        return ResponseEntity.ok(
                ApiResponse.ok(result)
        );
    }

    @GetMapping("/inventory/{hospitalId}")
    @Operation(summary = "Get hospital inventory")
    public ResponseEntity<List<String>> getInventory(
            @PathVariable Long hospitalId) {

        return ResponseEntity.ok(
                inventoryService.getHospitalInventory(hospitalId)
        );
    }

    @GetMapping("/hospital-requests/{hospitalId}")
    @PreAuthorize("hasRole('HOSPITAL') or hasRole('ADMIN')")
    @Operation(summary = "Get blood requests directed at a hospital")
    public ResponseEntity<List<BloodRequest>> hospitalRequests(
            @PathVariable Long hospitalId) {

        return ResponseEntity.ok(
                requestService.getHospitalRequests(hospitalId)
        );
    }

    @PutMapping("/requests/{id}/status")
    @PreAuthorize("hasRole('HOSPITAL') or hasRole('ADMIN')")
    @Operation(summary = "Update blood request status (hospital-side)")
    public ResponseEntity<ApiResponse> updateRequestStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        requestService.updateStatus(id, status);
        return ResponseEntity.ok(ApiResponse.ok("Request status updated to " + status));
    }
}