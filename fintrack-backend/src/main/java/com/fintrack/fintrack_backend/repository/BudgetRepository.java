package com.fintrack.fintrack_backend.repository;

import com.fintrack.fintrack_backend.entity.Budget;
import com.fintrack.fintrack_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByUserAndMonthAndYear(User user, int month, int year);

    Optional<Budget> findByUserAndMonthAndYearAndCategory(
            User user, int month, int year, String category);
}