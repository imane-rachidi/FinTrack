package com.fintrack.fintrack_backend.controller;

import com.fintrack.fintrack_backend.dto.DailyExpenseDTO;
import com.fintrack.fintrack_backend.dto.MonthlySummaryResponse;
import com.fintrack.fintrack_backend.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
@CrossOrigin
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/monthly")
    public ResponseEntity<MonthlySummaryResponse> getMonthlyDashboard(
            @RequestParam int month,
            @RequestParam int year) {

        return ResponseEntity.ok(
                dashboardService.getMonthlySummary(month, year));
    }

    @GetMapping("/daily-expenses")
    public ResponseEntity<List<DailyExpenseDTO>> getDailyExpenses(
            @RequestParam int month,
            @RequestParam int year) {

        return ResponseEntity.ok(
                dashboardService.getDailyExpenses(month, year));
    }

}