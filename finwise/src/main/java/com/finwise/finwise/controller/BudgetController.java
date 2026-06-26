package com.finwise.finwise.controller;

import com.finwise.finwise.entity.Budget;
import com.finwise.finwise.service.BudgetService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    @PostMapping
    public Budget createBudget(
            @RequestBody Budget budget) {

        return budgetService.saveBudget(budget);
    }

    @GetMapping
    public List<Budget> getBudgets() {

        return budgetService.getAllBudgets();
    }
}