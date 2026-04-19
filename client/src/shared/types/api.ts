export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp?: string;
}

export interface FieldValidationError {
  field: string;
  rejectedValue?: unknown;
  message: string;
}

export interface ErrorBody {
  status: number;
  error: string;
  message: string;
  path?: string;
  validationErrors?: FieldValidationError[];
  timestamp?: string;
}
