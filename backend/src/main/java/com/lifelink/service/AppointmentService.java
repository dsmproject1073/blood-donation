package com.lifelink.service;

import com.lifelink.dto.request.AppointmentRequest;
import com.lifelink.entity.*;
import com.lifelink.exception.*;
import com.lifelink.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DonorRepository donorRepository;
    private final HospitalRepository hospitalRepository;

    @Transactional
    public Appointment bookAppointment(Long userId, AppointmentRequest req) {
        Donor donor = donorRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Donor profile not found. Please complete your donor profile first."));

        Hospital hospital = hospitalRepository.findById(req.getHospitalId())
                .orElseThrow(() -> new ResourceNotFoundException("Hospital not found"));

        Appointment appointment = Appointment.builder()
                .donor(donor)
                .hospital(hospital)
                .scheduledDate(req.getScheduledDate())
                .scheduledTime(req.getScheduledTime())
                .notes(req.getNotes())
                .status("BOOKED")
                .build();

        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getMyAppointments(Long userId) {
        Donor donor = donorRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Donor profile not found"));
        return appointmentRepository.findByDonorId(donor.getId());
    }

    public List<Appointment> getHospitalAppointments(Long hospitalId) {
        return appointmentRepository.findByHospitalId(hospitalId);
    }

    @Transactional
    public Appointment updateStatus(Long appointmentId, String status) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }

    @Transactional
    public void cancelAppointment(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));
        appointment.setStatus("CANCELLED");
        appointmentRepository.save(appointment);
    }
}
