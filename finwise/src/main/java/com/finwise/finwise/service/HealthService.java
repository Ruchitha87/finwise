package com.finwise.finwise.service;

import com.finwise.finwise.dto.HealthScoreResponse;
import com.finwise.finwise.repository.BudgetRepository;
import com.finwise.finwise.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

@Service
public class HealthService {

    private final ExpenseRepository expenseRepository;
    private final BudgetRepository budgetRepository;

    public HealthService(ExpenseRepository expenseRepository,
                         BudgetRepository budgetRepository) {
        this.expenseRepository = expenseRepository;
        this.budgetRepository = budgetRepository;
    }

    public HealthScoreResponse calculateHealthScore() {

        Double totalExpenses = expenseRepository.getTotalExpenses();
        Double totalBudget = budgetRepository.getTotalBudget();

        Double remainingBudget = totalBudget - totalExpenses;

        Double budgetUsagePercentage = 0.0;
        Double budgetRemainingPercentage = 100.0;

        int healthScore = 100;

        if (totalBudget > 0) {

            budgetUsagePercentage =
                    (totalExpenses / totalBudget) * 100;

            budgetRemainingPercentage =
                    100 - budgetUsagePercentage;

            healthScore =
                    (int) Math.max(0, 100 - budgetUsagePercentage);
        }

        String status;
        String suggestion;

        if (healthScore >= 80) {

            status = "EXCELLENT";
            suggestion = "Excellent financial discipline! Keep maintaining your spending habits.";

        } else if (healthScore >= 60) {

            status = "GOOD";
            suggestion = "Good job! Try reducing unnecessary expenses to improve your score.";

        } else if (healthScore >= 40) {

            status = "AVERAGE";
            suggestion = "Your spending is increasing. Consider reviewing your monthly expenses.";

        } else {

            status = "POOR";
            suggestion = "Warning! Your expenses are very high compared to your budget.";

        }

        HealthScoreResponse response = new HealthScoreResponse();

        response.setTotalBudget(totalBudget);
        response.setTotalExpenses(totalExpenses);
        response.setRemainingBudget(remainingBudget);
        response.setHealthScore(healthScore);
        response.setStatus(status);
        response.setSuggestion(suggestion);

        response.setBudgetUsagePercentage(
                Math.round(budgetUsagePercentage * 100.0) / 100.0
        );

        response.setBudgetRemainingPercentage(
                Math.round(budgetRemainingPercentage * 100.0) / 100.0
        );
        return response;
    }
}
