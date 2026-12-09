package com.workorderhub.exception;

import java.util.ArrayList;
import java.util.List;

public class ValidationException extends RuntimeException {

    private final List<String> problems;

    public ValidationException(String message) {
        super(message);
        this.problems = List.of(message);
    }

    public ValidationException(List<String> problems) {
        super(String.join("; ", problems));
        this.problems = new ArrayList<>(problems);
    }

    public List<String> getProblems() {
        return problems;
    }
}
