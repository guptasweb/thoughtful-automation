import { Validators } from '@angular/forms';
import { FormFieldConfig, FormValidationMessages } from '../utils/form-field.interface';
import { FormUtilityService } from '../utils/form-utility.service';

// Package sorting thresholds
export const PACKAGE_THRESHOLDS = {
  BULKY_VOLUME: 1_000_000, // cm³
  BULKY_DIMENSION: 150, // cm
  HEAVY_MASS: 20, // kg
} as const;

// Form field names
export const FORM_FIELDS = {
  WIDTH: 'width',
  HEIGHT: 'height', 
  LENGTH: 'length',
  MASS: 'mass',
} as const;

// Sort result types
export const SORT_RESULTS = {
  STANDARD: 'STANDARD',
  SPECIAL: 'SPECIAL', 
  REJECTED: 'REJECTED',
} as const;

// Form configuration for package dimensions
export const PACKAGE_FORM_CONFIG: FormFieldConfig[] = [
  {
    name: FORM_FIELDS.WIDTH,
    label: 'Width (cm)',
    type: 'number',
    placeholder: 'Enter width',
    validators: [Validators.required, FormUtilityService.positiveNumberValidator],
    attributes: { min: 0, step: 0.01 }
  },
  {
    name: FORM_FIELDS.HEIGHT,
    label: 'Height (cm)',
    type: 'number',
    placeholder: 'Enter height',
    validators: [Validators.required, FormUtilityService.positiveNumberValidator],
    attributes: { min: 0, step: 0.01 }
  },
  {
    name: FORM_FIELDS.LENGTH,
    label: 'Length (cm)',
    type: 'number',
    placeholder: 'Enter length',
    validators: [Validators.required, FormUtilityService.positiveNumberValidator],
    attributes: { min: 0, step: 0.01 }
  },
  {
    name: FORM_FIELDS.MASS,
    label: 'Mass (kg)',
    type: 'number',
    placeholder: 'Enter mass',
    validators: [Validators.required, FormUtilityService.positiveNumberValidator],
    attributes: { min: 0, step: 0.01 }
  }
];

// Validation error messages
export const VALIDATION_MESSAGES: FormValidationMessages = {
  [FORM_FIELDS.WIDTH]: {
    required: 'Width is required',
    positiveNumber: 'Width must be greater than 0'
  },
  [FORM_FIELDS.HEIGHT]: {
    required: 'Height is required',
    positiveNumber: 'Height must be greater than 0'
  },
  [FORM_FIELDS.LENGTH]: {
    required: 'Length is required',
    positiveNumber: 'Length must be greater than 0'
  },
  [FORM_FIELDS.MASS]: {
    required: 'Mass is required',
    positiveNumber: 'Mass must be greater than 0'
  }
};

// Result messages
export const RESULT_MESSAGES = {
  [SORT_RESULTS.STANDARD]: '📦 STANDARD - Package can be handled normally',
  [SORT_RESULTS.SPECIAL]: '⚠️ SPECIAL - Package requires special handling',
  [SORT_RESULTS.REJECTED]: '❌ REJECTED - Package cannot be processed',
} as const; 