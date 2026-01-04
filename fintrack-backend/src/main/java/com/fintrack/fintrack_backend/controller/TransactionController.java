package com.fintrack.fintrack_backend.controller;

import com.fintrack.fintrack_backend.dto.TransactionRequest;
import com.fintrack.fintrack_backend.dto.TransactionResponse;
import com.fintrack.fintrack_backend.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transactions")
@RequiredArgsConstructor
@CrossOrigin
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping
    public ResponseEntity<String> addTransaction(
            @Valid @RequestBody TransactionRequest request) {

        transactionService.addTransaction(request);
        return ResponseEntity.ok("Transaction added");
    }

    @GetMapping
    public ResponseEntity<List<TransactionResponse>> getAll() {
        return ResponseEntity.ok(transactionService.getAllTransactions());
    }

    @GetMapping("/month")
    public ResponseEntity<List<TransactionResponse>> getMonthly(
            @RequestParam int year,
            @RequestParam int month) {

        return ResponseEntity.ok(
                transactionService.getMonthlyTransactions(year, month));
    }
}