package com.finwise.finwise.service;

import com.finwise.finwise.entity.Expense;
import com.finwise.finwise.repository.ExpenseRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public Expense addExpense(Expense expense) {

        expense.setExpenseDate(LocalDate.now());

        expense.setCreatedAt(LocalDateTime.now());

        return expenseRepository.save(expense);

    }

    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    public void deleteExpense(Long id) {
        expenseRepository.deleteById(id);
    }
}
