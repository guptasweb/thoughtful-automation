import { ValidatorFn } from '@angular/forms';

export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'password';
  placeholder: string;
  validators: ValidatorFn[];
  attributes?: {
    min?: number;
    max?: number;
    step?: number;
    [key: string]: any;
  };
}

export interface FormFieldError {
  [key: string]: string;
}

export interface FormValidationMessages {
  [fieldName: string]: FormFieldError;
} 