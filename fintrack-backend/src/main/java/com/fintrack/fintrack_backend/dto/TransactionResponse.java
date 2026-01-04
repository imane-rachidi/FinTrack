package com.fintrack.fintrack_backend.dto;

import com.fintrack.fintrack_backend.entity.TransactionType;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@Builder
public class TransactionResponse {

    private Long id;
    private Double amount;
    private String category;
    private LocalDate date;
    private TransactionType type;
    private String description;
}
