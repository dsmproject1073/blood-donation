package com.lifelink.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ChatbotMessageRequest {

    @NotBlank(message = "Message cannot be empty")
    private String message;
}