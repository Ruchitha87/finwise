package com.finwise.finwise.repository;

import com.finwise.finwise.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface BudgetRepository
        extends JpaRepository<Budget, Long> {
    @Query("SELECT COALESCE(SUM(b.totalBudget),0) FROM Budget b")
    Double getTotalBudget();
}
