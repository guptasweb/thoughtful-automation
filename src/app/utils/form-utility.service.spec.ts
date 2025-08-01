import { TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormUtilityService } from './form-utility.service';
import { FormFieldConfig, FormValidationMessages } from './form-field.interface';

describe('FormUtilityService', () => {
  let service: FormUtilityService;
  let formBuilder: FormBuilder;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FormUtilityService, FormBuilder]
    });
    service = TestBed.inject(FormUtilityService);
    formBuilder = TestBed.inject(FormBuilder);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createFormFromConfig', () => {
    it('should create form from configuration', () => {
      const config: FormFieldConfig[] = [
        {
          name: 'width',
          label: 'Width',
          type: 'number',
          placeholder: 'Enter width',
          validators: [Validators.required]
        },
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          placeholder: 'Enter height',
          validators: [Validators.required, Validators.min(1)]
        }
      ];

      const form = service.createFormFromConfig(config);

      expect(form.get('width')).toBeTruthy();
      expect(form.get('height')).toBeTruthy();
      expect(form.get('width')?.hasError('required')).toBe(true);
      expect(form.get('height')?.hasError('required')).toBe(true);
    });
  });

  describe('hasFieldError', () => {
    let form: FormGroup;

    beforeEach(() => {
      form = formBuilder.group({
        width: ['', Validators.required]
      });
    });

    it('should return false when field is valid', () => {
      form.patchValue({ width: '10' });
      expect(service.hasFieldError(form, 'width')).toBe(false);
    });

    it('should return false when field is invalid but not touched or dirty', () => {
      expect(service.hasFieldError(form, 'width')).toBe(false);
    });

    it('should return true when field is invalid and touched', () => {
      form.get('width')?.markAsTouched();
      expect(service.hasFieldError(form, 'width')).toBe(true);
    });

    it('should return true when field is invalid and submitted is true', () => {
      expect(service.hasFieldError(form, 'width', true)).toBe(true);
    });
  });

  describe('getFieldError', () => {
    let form: FormGroup;
    const validationMessages: FormValidationMessages = {
      width: {
        required: 'Width is required',
        min: 'Width must be positive'
      }
    };

    beforeEach(() => {
      form = formBuilder.group({
        width: ['', [Validators.required, Validators.min(1)]]
      });
    });

    it('should return correct error message for required error', () => {
      const error = service.getFieldError(form, 'width', validationMessages);
      expect(error).toBe('Width is required');
    });

    it('should return correct error message for min error', () => {
      form.patchValue({ width: '0' });
      const error = service.getFieldError(form, 'width', validationMessages);
      expect(error).toBe('Width must be positive');
    });

    it('should return empty string when no errors', () => {
      form.patchValue({ width: '10' });
      const error = service.getFieldError(form, 'width', validationMessages);
      expect(error).toBe('');
    });
  });

  describe('utility methods', () => {
    let form: FormGroup;

    beforeEach(() => {
      form = formBuilder.group({
        width: ['10'],
        height: ['20']
      });
    });

    it('should check if form is valid', () => {
      expect(service.isFormValid(form)).toBe(true);
    });

    it('should get form values', () => {
      const values = service.getFormValues(form);
      expect(values).toEqual({ width: '10', height: '20' });
    });

    it('should reset form', () => {
      service.resetForm(form);
      expect(form.value).toEqual({ width: null, height: null });
    });

    it('should set form values', () => {
      service.setFormValues(form, { width: '30', height: '40' });
      expect(form.value).toEqual({ width: '30', height: '40' });
    });

    it('should mark all fields as touched', () => {
      service.markAllFieldsAsTouched(form);
      expect(form.get('width')?.touched).toBe(true);
      expect(form.get('height')?.touched).toBe(true);
    });
  });

  describe('positiveNumberValidator', () => {
    it('should return null for positive numbers', () => {
      const control = formBuilder.control('10');
      const result = FormUtilityService.positiveNumberValidator(control);
      expect(result).toBeNull();
    });

    it('should return null for empty values', () => {
      const control = formBuilder.control('');
      const result = FormUtilityService.positiveNumberValidator(control);
      expect(result).toBeNull();
    });

    it('should return error for zero', () => {
      const control = formBuilder.control('0');
      const result = FormUtilityService.positiveNumberValidator(control);
      expect(result).toEqual({ positiveNumber: true });
    });

    it('should return error for negative numbers', () => {
      const control = formBuilder.control('-5');
      const result = FormUtilityService.positiveNumberValidator(control);
      expect(result).toEqual({ positiveNumber: true });
    });

    it('should return error for non-numeric values', () => {
      const control = formBuilder.control('abc');
      const result = FormUtilityService.positiveNumberValidator(control);
      expect(result).toEqual({ positiveNumber: true });
    });
  });
}); 