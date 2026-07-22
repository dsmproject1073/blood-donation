package com.lifelink.service;

import com.lifelink.dto.request.DonorRequest;
import com.lifelink.entity.*;
import com.lifelink.exception.*;
import com.lifelink.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DonorService {

    private final DonorRepository donorRepository;
    private final UserRepository userRepository;

    @Transactional
    public Donor registerDonor(Long userId, DonorRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (donorRepository.findByUserId(userId).isPresent()) {
            throw new BadRequestException("Donor profile already exists for this user");
        }

        Donor donor = Donor.builder()
                .user(user)
                .bloodGroup(req.getBloodGroup())
                .dateOfBirth(req.getDateOfBirth())
                .gender(req.getGender())
                .address(req.getAddress())
                .city(req.getCity())
                .state(req.getState())
                .medicalNotes(req.getMedicalNotes())
                .isAvailable(true)
                .build();

        return donorRepository.save(donor);
    }

    public Donor getDonorByUserId(Long userId) {
        return donorRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Donor profile not found"));
    }

    public List<Donor> searchDonors(String bloodGroup, String city) {
        if (city != null && !city.isEmpty()) {
            return donorRepository.findByBloodGroupAndCity(bloodGroup, city);
        }
        return donorRepository.findByBloodGroup(bloodGroup);
    }

    @Transactional
    public Donor updateAvailability(Long userId, Boolean available) {
        Donor donor = getDonorByUserId(userId);
        donor.setIsAvailable(available);
        return donorRepository.save(donor);
    }

    public List<Donor> getAllAvailableDonors() {
        return donorRepository.findByIsAvailableTrue();
    }
}