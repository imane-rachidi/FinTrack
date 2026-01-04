package com.fintrack.fintrack_backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class PredictionResponse {
    private Double predicted_monthly_expense;
}
