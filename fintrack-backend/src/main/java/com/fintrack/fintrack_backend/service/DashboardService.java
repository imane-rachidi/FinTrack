package com.fintrack.fintrack_backend.service;

import com.fintrack.fintrack_backend.dto.CategorySummary;
import com.fintrack.fintrack_backend.dto.DailyExpenseDTO;
import com.fintrack.fintrack_backend.dto.MonthlySummaryResponse;
import com.fintrack.fintrack_backend.entity.Transaction;
import com.fintrack.fintrack_backend.entity.TransactionType;
import com.fintrack.fintrack_backend.entity.User;
import com.fintrack.fintrack_backend.repository.TransactionRepository;
import com.fintrack.fintrack_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public MonthlySummaryResponse getMonthlySummary(int month, int year) {

        User user = getCurrentUser();

        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

        List<Transaction> transactions =
                transactionRepository.findByUserAndDateBetween(user, start, end);

        double income = transactions.stream()
                .filter(t -> t.getType() == TransactionType.INCOME)
                .mapToDouble(Transaction::getAmount)
                .sum();

        double expense = transactions.stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .mapToDouble(Transaction::getAmount)
                .sum();

        Map<String, Double> categoryMap = transactions.stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .collect(Collectors.groupingBy(
                        Transaction::getCategory,
                        Collectors.summingDouble(Transaction::getAmount)
                ));

        List<CategorySummary> categorySummaries = categoryMap.entrySet()
                .stream()
                .map(e -> new CategorySummary(e.getKey(), e.getValue()))
                .toList();

        return MonthlySummaryResponse.builder()
                .totalIncome(income)
                .totalExpense(expense)
                .balance(income - expense)
                .expenseByCategory(categorySummaries)
                .build();
    }

    public List<DailyExpenseDTO> getDailyExpenses(int month, int year) {

        User user = getCurrentUser();

        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

        List<Transaction> transactions =
                transactionRepository.findByUserAndDateBetween(user, start, end);

        Map<Integer, Double> dailyMap = transactions.stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .collect(Collectors.groupingBy(
                        t -> t.getDate().getDayOfMonth(),
                        Collectors.summingDouble(Transaction::getAmount)
                ));

        return dailyMap.entrySet().stream()
                .map(e -> new DailyExpenseDTO(e.getKey(), e.getValue()))
                .toList();
    }

}
