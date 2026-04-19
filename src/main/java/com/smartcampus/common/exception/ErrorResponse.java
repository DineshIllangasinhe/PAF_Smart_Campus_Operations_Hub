package com.smartcampus.common.exception;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.List;

/**
 * RFC-style error body returned by {@link GlobalExceptionHandler}.
 */
@Data
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ErrorResponse {

    private int status;
    private String error;
    private String message;
    private String path;
    private List<FieldValidationError> validationErrors;

    @Builder.Default
    private Instant timestamp = Instant.now();

    @Data
    @Builder
    public static class FieldValidationError {
        private String field;
        private Object rejectedValue;
        private String message;
    }
}
