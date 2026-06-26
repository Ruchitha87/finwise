package com.finwise.finwise.repository;

import org.springframework.data.jpa.repository.Query;
import com.finwise.finwise.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpenseRepository
        extends JpaRepository<Expense, Long> {
    @Query("SELECT COALESCE(SUM(e.amount),0) FROM Expense e")
    Double getTotalExpenses();
}
