package com.example.garageguide.controller;

import com.example.garageguide.model.ContactMessage;
import com.example.garageguide.repository.ContactRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactRepository contactRepository;

    public ContactController(
            ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    // Save a submitted contact message
    @PostMapping
    public ResponseEntity<Void> submitMessage(
            @Valid @RequestBody ContactMessage contactMessage) {

        contactMessage.setId(null);
        contactRepository.save(contactMessage);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .build();
    }
}