import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, AbstractControl, ValidationErrors } from '@angular/forms';
import { FormFieldConfig, FormValidationMessages } from './form-field.interface';

@Injectable({
  providedIn: 'root'
})
export class FormUtilityService {

  constructor(private fb: FormBuilder) {}

  /**
   * Creates a FormGroup from field configurations
   */
  createFormFromConfig(fieldsConfig: FormFieldConfig[]): FormGroup {
    const formControls: { [key: string]: any } = {};
    
    fieldsConfig.forEach(field => {
      formControls[field.name] = ['', field.validators];
    });

    return this.fb.group(formControls);
  }

  /**
   * Checks if a form field has validation errors and should display them
   */
  hasFieldError(form: FormGroup, fieldName: string, submitted: boolean = false): boolean {
    const control = form.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched || submitted));
  }

  /**
   * Gets the first validation error message for a field
   */
  getFieldError(
    form: FormGroup, 
    fieldName: string, 
    validationMessages: FormValidationMessages
  ): string {
    const control = form.get(fieldName);
    
    if (!control?.errors || !validationMessages[fieldName]) {
      return '';
    }

    // Return the first error message found
    const errorKey = Object.keys(control.errors)[0];
    return validationMessages[fieldName][errorKey] || `${fieldName} is invalid`;
  }

  /**
   * Checks if the entire form is valid
   */
  isFormValid(form: FormGroup): boolean {
    return form.valid;
  }

  /**
   * Marks all fields as touched to trigger validation display
   */
  markAllFieldsAsTouched(form: FormGroup): void {
    Object.keys(form.controls).forEach(key => {
      form.get(key)?.markAsTouched();
    });
  }

  /**
   * Gets all form values as a typed object
   */
  getFormValues<T>(form: FormGroup): T {
    return form.value as T;
  }

  /**
   * Resets the form to initial state
   */
  resetForm(form: FormGroup): void {
    form.reset();
  }

  /**
   * Sets form values programmatically
   */
  setFormValues(form: FormGroup, values: { [key: string]: any }): void {
    form.patchValue(values);
  }

  /**
   * Validates a specific field and returns boolean
   */
  isFieldValid(form: FormGroup, fieldName: string): boolean {
    const control = form.get(fieldName);
    return !!(control && control.valid);
  }

  /**
   * Gets all validation errors for the form
   */
  getFormErrors(form: FormGroup): { [key: string]: ValidationErrors | null } {
    const errors: { [key: string]: ValidationErrors | null } = {};
    
    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);
      if (control && control.errors) {
        errors[key] = control.errors;
      }
    });

    return errors;
  }

  /**
   * Utility to create a numeric validator that checks for positive values
   */
  static positiveNumberValidator(control: AbstractControl): ValidationErrors | null {
    const value = parseFloat(control.value);
    
    if (control.value === '' || control.value === null) {
      return null; // Let required validator handle empty values
    }

    if (isNaN(value) || value <= 0) {
      return { positiveNumber: true };
    }

    return null;
  }
} 