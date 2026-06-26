package com.finwise.finwise.service;
import java.util.Optional;
import com.finwise.finwise.entity.Budget;
import com.finwise.finwise.dto.DashboardResponse;
import com.finwise.finwise.entity.Expense;
import com.finwise.finwise.repository.ExpenseRepository;
import org.springframework.stereotype.Service;
import com.finwise.finwise.repository.BudgetRepository;

import java.util.List;

@Service
public class DashboardService {

    private final ExpenseRepository expenseRepository;
    private final BudgetRepository budgetRepository;

    public DashboardService(ExpenseRepository expenseRepository,
                            BudgetRepository budgetRepository) {

        this.expenseRepository = expenseRepository;
        this.budgetRepository = budgetRepository;
    }

    public DashboardResponse getDashboard() {

        Budget budget = budgetRepository.findAll()
                .stream()
                .findFirst()
                .orElse(new Budget());

        double totalBudget = budget.getTotalBudget() != null ? budget.getTotalBudget() : 0;

        double totalExpenses = expenseRepository.findAll()
                .stream()
                .filter(e -> e.getAmount() != null)
                .mapToDouble(e -> e.getAmount())
                .sum();

        double remaining = totalBudget - totalExpenses;

        int healthScore = (totalBudget == 0)
                ? 0
                : (int) ((remaining / totalBudget) * 100);

        DashboardResponse response = new DashboardResponse();

        response.setTotalBudget(totalBudget);
        response.setTotalExpenses(totalExpenses);
        response.setRemainingBudget(remaining);
        response.setHealthScore(healthScore);

        return response;
    }
}