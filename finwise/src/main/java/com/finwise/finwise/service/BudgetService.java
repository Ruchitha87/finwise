package com.finwise.finwise.service;

import com.finwise.finwise.entity.Budget;
import com.finwise.finwise.repository.BudgetRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;

    public BudgetService(BudgetRepository budgetRepository) {
        this.budgetRepository = budgetRepository;
    }

    public Budget saveBudget(Budget budget) {

        // delete old budget (IMPORTANT)
        budgetRepository.deleteAll();

        // save new one
        return budgetRepository.save(budget);
    }

    public List<Budget> getAllBudgets() {
        return budgetRepository.findAll();
    }
}
