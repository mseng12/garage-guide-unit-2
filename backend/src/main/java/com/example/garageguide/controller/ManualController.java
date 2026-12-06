package com.example.garageguide.controller;

import com.example.garageguide.model.Manual;
import com.example.garageguide.repository.ManualRepository;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@RestController
@RequestMapping("/api/manuals")
public class ManualController {

    private final ManualRepository manualRepository;

    public ManualController(ManualRepository manualRepository) {
        this.manualRepository = manualRepository;
    }

    @GetMapping
    public List<Manual> getAllManuals() {
        return manualRepository.findAll();
    }
}