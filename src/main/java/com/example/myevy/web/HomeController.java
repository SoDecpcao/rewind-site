package com.example.myevy.web;


import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.time.LocalDateTime;
import java.time.Month;

@Controller
public class HomeController {

    // Data do início do relacionamento
    private static final LocalDateTime RELATIONSHIP_START =
            LocalDateTime.of(2019, Month.FEBRUARY, 8, 10, 30);

    @GetMapping("/")
    public String home(Model model) {
        // Envia os dados para o template (HTML)
        model.addAttribute("startIso", RELATIONSHIP_START.toString());
        model.addAttribute("chapters", SampleData.chapters());
        return "index"; // nome do arquivo HTML em /resources/templates/
    }
}