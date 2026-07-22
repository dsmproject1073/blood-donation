package com.lifelink.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class DonorRequest {

    @NotBlank(message = "Blood group is required")
    private String bloodGroup;

    @NotNull(message = "Date of birth is required")
    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @NotBlank(message = "Gender is required")
    private String gender;

    private String address;

    @NotBlank(message = "City is required")
    private String city;

    private String state;

    private String medicalNotes;
}
