package com.example.garageguide.repository;

import com.example.garageguide.model.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepository
        extends JpaRepository<ContactMessage, Long> {
}