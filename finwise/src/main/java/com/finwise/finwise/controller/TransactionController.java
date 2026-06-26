package com.finwise.finwise.controller;

import com.finwise.finwise.dto.TransactionParseRequest;
import com.finwise.finwise.dto.TransactionParseResponse;
import com.finwise.finwise.service.TransactionParserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/parser")
public class TransactionController {

    private final TransactionParserService parserService;

    public TransactionController(TransactionParserService parserService) {
        this.parserService = parserService;
    }

    @PostMapping("/analyze")
    public TransactionParseResponse analyze(
            @RequestBody TransactionParseRequest request) {

        return parserService.parse(request);
    }

}
