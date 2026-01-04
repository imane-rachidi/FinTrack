package com.fintrack.fintrack_backend.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class MonthlySummaryResponse {

    private Double totalIncome;
    private Double totalExpense;
    private Double balance;

    private List<CategorySummary> expenseByCategory;
}
