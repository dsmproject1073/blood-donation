package com.lifelink.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class HospitalRequest {

    @NotBlank(message = "Hospital name is required")
    private String hospitalName;

    private String licenseNumber;

    private String address;

    @NotBlank(message = "City is required")
    private String city;

    private String state;
}
