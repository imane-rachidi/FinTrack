package com.fintrack.fintrack_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CategorySummary {
    private String category;
    private Double total;
}