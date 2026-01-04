package com.fintrack.fintrack_backend.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class BudgetResponse {

    private String category;
    private Double limitAmount;
    private Double spentAmount;
    private Double remainingAmount;
    private String status; // OK, WARNING, EXCEEDED
}
