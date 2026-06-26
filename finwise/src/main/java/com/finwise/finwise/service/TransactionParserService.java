package com.finwise.finwise.service;

import com.finwise.finwise.dto.TransactionParseRequest;
import com.finwise.finwise.dto.TransactionParseResponse;
import com.finwise.finwise.enums.ExpenseCategory;
import org.springframework.stereotype.Service;
import com.finwise.finwise.entity.Expense;
import com.finwise.finwise.repository.ExpenseRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class TransactionParserService {
    private final ExpenseRepository expenseRepository;

    public TransactionParserService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public TransactionParseResponse parse(TransactionParseRequest request) {

        String message = request.getMessage().toUpperCase();

        TransactionParseResponse response = new TransactionParseResponse();

        //-------------------------
        // Extract Amount
        //-------------------------

        Pattern amountPattern =
                Pattern.compile("RS\\.?\\s*(\\d+(\\.\\d+)?)");

        Matcher amountMatcher =
                amountPattern.matcher(message);

        if (amountMatcher.find()) {
            response.setAmount(
                    Double.parseDouble(amountMatcher.group(1))
            );
        }

        //-------------------------
        // Payment Method
        //-------------------------

        if (message.contains("UPI"))
            response.setPaymentMethod("UPI");

        else if (message.contains("CARD"))
            response.setPaymentMethod("CARD");

        else
            response.setPaymentMethod("UNKNOWN");

        //-------------------------
        // Merchant Detection
        //-------------------------

        if (message.contains("ZOMATO")) {

            response.setMerchant("ZOMATO");
            response.setCategory(ExpenseCategory.FOOD);

        } else if (message.contains("SWIGGY")) {

            response.setMerchant("SWIGGY");
            response.setCategory(ExpenseCategory.FOOD);

        } else if (message.contains("UBER")) {

            response.setMerchant("UBER");
            response.setCategory(ExpenseCategory.TRANSPORT);

        } else if (message.contains("OLA")) {

            response.setMerchant("OLA");
            response.setCategory(ExpenseCategory.TRANSPORT);

        } else if (message.contains("AMAZON")) {

            response.setMerchant("AMAZON");
            response.setCategory(ExpenseCategory.SHOPPING);

        } else if (message.contains("FLIPKART")) {

            response.setMerchant("FLIPKART");
            response.setCategory(ExpenseCategory.SHOPPING);

        } else {

            response.setMerchant("UNKNOWN");
            response.setCategory(ExpenseCategory.OTHER);

        }

        response.setSource("SMS");

        return response;
    }
}
