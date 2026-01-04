package com.fintrack.fintrack_backend.service;

import com.fintrack.fintrack_backend.dto.TransactionRequest;
import com.fintrack.fintrack_backend.dto.TransactionResponse;
import com.fintrack.fintrack_backend.entity.Transaction;
import com.fintrack.fintrack_backend.entity.User;
import com.fintrack.fintrack_backend.repository.TransactionRepository;
import com.fintrack.fintrack_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public void addTransaction(TransactionRequest request) {

        User user = getCurrentUser();

        Transaction transaction = Transaction.builder()
                .amount(request.getAmount())
                .category(request.getCategory())
                .date(request.getDate())
                .type(request.getType())
                .description(request.getDescription())
                .user(user)
                .build();

        transactionRepository.save(transaction);
    }

    public List<TransactionResponse> getAllTransactions() {

        User user = getCurrentUser();

        return transactionRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<TransactionResponse> getMonthlyTransactions(
            int year, int month) {

        User user = getCurrentUser();

        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

        return transactionRepository
                .findByUserAndDateBetween(user, start, end)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private TransactionResponse mapToResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .amount(t.getAmount())
                .category(t.getCategory())
                .date(t.getDate())
                .type(t.getType())
                .description(t.getDescription())
                .build();
    }
}
