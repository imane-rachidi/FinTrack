package com.fintrack.fintrack_backend.controller;

import com.fintrack.fintrack_backend.dto.BudgetRequest;
import com.fintrack.fintrack_backend.dto.BudgetResponse;
import com.fintrack.fintrack_backend.service.BudgetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/budgets")
@RequiredArgsConstructor
@CrossOrigin
public class BudgetController {

    private final BudgetService budgetService;

    @PostMapping
    public ResponseEntity<String> setBudget(
            @Valid @RequestBody BudgetRequest request) {

        budgetService.setBudget(request);
        return ResponseEntity.ok("Budget saved");
    }

    @GetMapping
    public ResponseEntity<List<BudgetResponse>> getBudgets(
            @RequestParam int month,
            @RequestParam int year) {

        return ResponseEntity.ok(
                budgetService.getMonthlyBudgets(month, year));
    }
}