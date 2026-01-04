package com.fintrack.fintrack_backend.controller;

import com.fintrack.fintrack_backend.dto.PredictionResponse;
import com.fintrack.fintrack_backend.service.PredictionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/prediction")
@RequiredArgsConstructor
@CrossOrigin
public class PredictionController {

    private final PredictionService predictionService;

    @GetMapping
    public ResponseEntity<PredictionResponse> predict(
            @RequestParam int month,
            @RequestParam int year) {

        return ResponseEntity.ok(
                predictionService.predictMonthlyExpense(month, year));
    }
}
