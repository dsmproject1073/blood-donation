package com.lifelink.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;

@Slf4j
@Service
public class ChatbotService {

    private final Map<List<String>, List<String>> intentMap = new LinkedHashMap<>();

    public ChatbotService() {
        // Load intents in constructor
        intentMap.put(
            List.of("hello", "hi", "hey", "good morning", "good evening", "start"),
            List.of("Hello! Welcome to LifeLink 🩸 How can I help you today?",
                    "Hi there! I'm the LifeLink assistant. Ask me about blood donation!")
        );
        intentMap.put(
            List.of("can i donate", "am i eligible", "eligibility", "who can donate",
                    "requirements", "criteria"),
            List.of("To donate blood you must:\n" +
                    "• Age: 18–65 years\n" +
                    "• Weight: at least 50 kg\n" +
                    "• Hemoglobin: ≥12.5 g/dL\n" +
                    "• Last donation: more than 90 days ago\n\n" +
                    "Do you have any specific health concerns?")
        );
        intentMap.put(
            List.of("blood group", "blood type", "blood types", "compatible", "compatibility"),
            List.of("There are 8 blood types: A+, A-, B+, B-, AB+, AB-, O+, O-\n\n" +
                    "🔴 O- is the universal donor (anyone can receive it)\n" +
                    "🟢 AB+ is the universal recipient (can receive from all)\n\n" +
                    "Would you like to know specific compatibility?")
        );
        intentMap.put(
            List.of("emergency", "urgent", "need blood now", "critical", "immediately"),
            List.of("🚨 EMERGENCY DETECTED!\n\n" +
                    "Please:\n" +
                    "1. Call emergency: 108\n" +
                    "2. Use the Emergency Request button on the homepage\n" +
                    "3. Contact your nearest hospital immediately\n\n" +
                    "I am alerting nearby available donors now!")
        );
        intentMap.put(
            List.of("appointment", "book", "schedule", "when can i donate", "slot"),
            List.of("To book a donation appointment:\n\n" +
                    "1. Log in to your Donor account\n" +
                    "2. Go to Donor Dashboard\n" +
                    "3. Click 'Book Appointment'\n" +
                    "4. Choose hospital and time slot\n\n" +
                    "Need help finding a nearby center?")
        );
        intentMap.put(
            List.of("blood availability", "available blood", "blood stock", "check blood",
                    "inventory"),
            List.of("You can check live blood availability on our 'Search Blood' page.\n\n" +
                    "Filter by:\n" +
                    "• Blood group\n" +
                    "• City\n\n" +
                    "Which blood group are you looking for?")
        );
        intentMap.put(
            List.of("thank", "thanks", "bye", "goodbye", "see you"),
            List.of("Thank you for using LifeLink! 💪🩸\n" +
                    "Every donation saves up to 3 lives. Goodbye!")
        );
        intentMap.put(
            List.of("register", "sign up", "create account", "join"),
            List.of("To register on LifeLink:\n\n" +
                    "1. Click 'Register' on the homepage\n" +
                    "2. Choose your role: Donor, Hospital, or Receiver\n" +
                    "3. Fill in your details\n" +
                    "4. Verify your email via OTP\n\n" +
                    "It takes less than 2 minutes!")
        );
    }

    public String processMessage(String userMessage) {
        String msg = userMessage.toLowerCase().trim();

        int bestScore = 0;
        List<String> bestResponses = null;

        for (Map.Entry<List<String>, List<String>> entry : intentMap.entrySet()) {
            int score = 0;
            for (String keyword : entry.getKey()) {
                if (msg.contains(keyword)) score++;
            }
            if (score > bestScore) {
                bestScore = score;
                bestResponses = entry.getValue();
            }
        }

        if (bestResponses == null || bestScore == 0) {
            return "I'm not sure about that. You can ask me about:\n\n" +
                   "• Donor eligibility\n" +
                   "• Blood types\n" +
                   "• Booking appointments\n" +
                   "• Blood availability\n" +
                   "• Emergency help";
        }

        return bestResponses.get(new Random().nextInt(bestResponses.size()));
    }
}