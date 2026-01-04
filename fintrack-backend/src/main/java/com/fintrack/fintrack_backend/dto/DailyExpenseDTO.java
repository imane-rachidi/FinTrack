package com.fintrack.fintrack_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DailyExpenseDTO {
    private int day;
    private double totalExpense;
}
