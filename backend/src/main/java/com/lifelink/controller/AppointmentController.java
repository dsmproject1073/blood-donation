package com.lifelink.controller;

import com.lifelink.dto.request.AppointmentRequest;
import com.lifelink.dto.response.ApiResponse;
import com.lifelink.entity.Appointment;
import com.lifelink.security.UserDetailsImpl;
import com.lifelink.service.AppointmentService;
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
@RequestMapping("/api/appointments")
@Tag(name = "Appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping("/book")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Book appointment")
    public ResponseEntity<ApiResponse> book(
            @AuthenticationPrincipal UserDetailsImpl user,
            @Valid @RequestBody AppointmentRequest req) {
        Appointment appointment = appointmentService.bookAppointment(user.getId(), req);
        return ResponseEntity.ok(ApiResponse.ok("Appointment booked", appointment));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Get my appointments")
    public ResponseEntity<List<Appointment>> myAppointments(
            @AuthenticationPrincipal UserDetailsImpl user) {
        return ResponseEntity.ok(appointmentService.getMyAppointments(user.getId()));
    }

    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Cancel appointment")
    public ResponseEntity<ApiResponse> cancel(@PathVariable Long id) {
        appointmentService.cancelAppointment(id);
        return ResponseEntity.ok(ApiResponse.ok("Appointment cancelled"));
    }

    @GetMapping("/hospital/{hospitalId}")
    @PreAuthorize("hasRole('HOSPITAL') or hasRole('ADMIN')")
    @Operation(summary = "Get hospital appointments")
    public ResponseEntity<List<Appointment>> hospitalAppointments(
            @PathVariable Long hospitalId) {
        return ResponseEntity.ok(appointmentService.getHospitalAppointments(hospitalId));
    }
}