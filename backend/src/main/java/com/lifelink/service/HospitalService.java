package com.lifelink.service;

import com.lifelink.dto.request.HospitalRequest;
import com.lifelink.entity.*;
import com.lifelink.exception.*;
import com.lifelink.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HospitalService {

    private final HospitalRepository hospitalRepository;
    private final UserRepository userRepository;

    @Transactional
    public Hospital registerHospital(Long userId, HospitalRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (hospitalRepository.findByUserId(userId).isPresent()) {
            throw new BadRequestException("Hospital profile already exists for this user");
        }

        Hospital hospital = Hospital.builder()
                .user(user)
                .hospitalName(req.getHospitalName())
                .licenseNumber(req.getLicenseNumber())
                .address(req.getAddress())
                .city(req.getCity())
                .state(req.getState())
                .isVerified(false)
                .build();

        return hospitalRepository.save(hospital);
    }

    public Hospital getHospitalByUserId(Long userId) {
        return hospitalRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Hospital profile not found. Please complete registration."));
    }

    public List<Hospital> getAllVerifiedHospitals() {
        return hospitalRepository.findByIsVerifiedTrue();
    }

    public List<Hospital> getAllHospitals() {
        return hospitalRepository.findAll();
    }
}
