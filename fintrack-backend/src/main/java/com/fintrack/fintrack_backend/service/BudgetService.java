package com.fintrack.fintrack_backend.service;

import com.fintrack.fintrack_backend.dto.BudgetRequest;
import com.fintrack.fintrack_backend.dto.BudgetResponse;
import com.fintrack.fintrack_backend.entity.Budget;
import com.fintrack.fintrack_backend.entity.Transaction;
import com.fintrack.fintrack_backend.entity.TransactionType;
import com.fintrack.fintrack_backend.entity.User;
import com.fintrack.fintrack_backend.repository.BudgetRepository;
import com.fintrack.fintrack_backend.repository.TransactionRepository;
import com.fintrack.fintrack_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public void setBudget(BudgetRequest request) {

        User user = getCurrentUser();

        Budget budget = budgetRepository
                .findByUserAndMonthAndYearAndCategory(
                        user, request.getMonth(), request.getYear(), request.getCategory())
                .orElse(Budget.builder().user(user).build());

        budget.setMonth(request.getMonth());
        budget.setYear(request.getYear());
        budget.setCategory(request.getCategory());
        budget.setLimitAmount(request.getLimitAmount());

        budgetRepository.save(budget);
    }

    public List<BudgetResponse> getMonthlyBudgets(int month, int year) {

        User user = getCurrentUser();

        List<Budget> budgets =
                budgetRepository.findByUserAndMonthAndYear(user, month, year);

        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

        List<Transaction> transactions =
                transactionRepository.findByUserAndDateBetween(user, start, end);

        return budgets.stream().map(budget -> {

            double spent = transactions.stream()
                    .filter(t ->
                            t.getType() == TransactionType.EXPENSE &&
                                    t.getCategory().equalsIgnoreCase(budget.getCategory()))
                    .mapToDouble(Transaction::getAmount)
                    .sum();

            double remaining = budget.getLimitAmount() - spent;

            String status = "OK";
            if (spent >= budget.getLimitAmount()) {
                status = "EXCEEDED";
            } else if (spent >= 0.8 * budget.getLimitAmount()) {
                status = "WARNING";
            }

            return BudgetResponse.builder()
                    .category(budget.getCategory())
                    .limitAmount(budget.getLimitAmount())
                    .spentAmount(spent)
                    .remainingAmount(remaining)
                    .status(status)
                    .build();
        }).toList();
    }
}
