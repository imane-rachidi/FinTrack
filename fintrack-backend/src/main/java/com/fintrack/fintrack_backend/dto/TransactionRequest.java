package com.fintrack.fintrack_backend.dto;

import com.fintrack.fintrack_backend.entity.TransactionType;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter @Setter
public class TransactionRequest {

    @NotNull
    private Double amount;

    @NotNull
    private String category;

    @NotNull
    private LocalDate date;

    @NotNull
    private TransactionType type;

    private String description;
}