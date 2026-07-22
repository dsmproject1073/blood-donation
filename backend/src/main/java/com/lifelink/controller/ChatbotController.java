package com.lifelink.controller;

import com.lifelink.dto.request.ChatbotMessageRequest;
import com.lifelink.service.ChatbotService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chatbot")
@Tag(name = "Chatbot")
@RequiredArgsConstructor
public class ChatbotController {

    private final ChatbotService chatbotService;

    @PostMapping("/message")
    @Operation(summary = "Send message to chatbot")
    public ResponseEntity<Map<String, String>> chat(
            @Valid @RequestBody ChatbotMessageRequest req) {
        String response = chatbotService.processMessage(req.getMessage());
        return ResponseEntity.ok(Map.of("response", response));
    }
}