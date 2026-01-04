package com.fintrack.fintrack_backend.service;

import com.fintrack.fintrack_backend.dto.DailyExpenseDTO;
import com.fintrack.fintrack_backend.dto.PredictionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PredictionService {

    private final DashboardService dashboardService;
    private final RestTemplate restTemplate = new RestTemplate();

    public PredictionResponse predictMonthlyExpense(int month, int year) {

        List<DailyExpenseDTO> dailyExpenses =
                dashboardService.getDailyExpenses(month, year);

        Map<String, Object> request = new HashMap<>();
        request.put("daily_expenses", dailyExpenses);

        return restTemplate.postForObject(
                "http://localhost:5000/predict",
                request,
                PredictionResponse.class
        );
    }
}