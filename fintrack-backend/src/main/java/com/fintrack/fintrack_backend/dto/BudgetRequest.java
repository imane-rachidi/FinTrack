package com.fintrack.fintrack_backend.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class BudgetRequest {

    @NotNull
    private int month;

    @NotNull
    private int year;

    private String category;

    @NotNull
    private Double limitAmount;
}
