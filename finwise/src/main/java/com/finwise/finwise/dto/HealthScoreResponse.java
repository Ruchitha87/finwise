package com.finwise.finwise.dto;

public class HealthScoreResponse {

    private Double totalBudget;

    private Double totalExpenses;

    private Double remainingBudget;

    private Integer healthScore;

    private String status;

    private String suggestion;

    private Double budgetUsagePercentage;

    private Double budgetRemainingPercentage;

    public Double getBudgetRemainingPercentage() {
        return budgetRemainingPercentage;
    }

    public HealthScoreResponse() {
    }

    public void setBudgetRemainingPercentage(Double budgetRemainingPercentage) {
        this.budgetRemainingPercentage = budgetRemainingPercentage;
    }

    public Double getTotalBudget() {
        return totalBudget;
    }

    public void setTotalBudget(Double totalBudget) {
        this.totalBudget = totalBudget;
    }

    public Double getTotalExpenses() {
        return totalExpenses;
    }

    public void setTotalExpenses(Double totalExpenses) {
        this.totalExpenses = totalExpenses;
    }

    public Double getRemainingBudget() {
        return remainingBudget;
    }

    public void setRemainingBudget(Double remainingBudget) {
        this.remainingBudget = remainingBudget;
    }

    public Integer getHealthScore() {
        return healthScore;
    }

    public void setHealthScore(Integer healthScore) {
        this.healthScore = healthScore;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getSuggestion() {
        return suggestion;
    }

    public Double getBudgetUsagePercentage() {
        return budgetUsagePercentage;
    }

    public void setBudgetUsagePercentage(Double budgetUsagePercentage) {
        this.budgetUsagePercentage = budgetUsagePercentage;
    }

    public void setSuggestion(String suggestion) {
        this.suggestion = suggestion;
    }
}
