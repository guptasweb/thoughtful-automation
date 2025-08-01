import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { PackageSorterService, PackageDimensions, PackageAnalysis, SortResult } from '../../services/package-sorter.service';
import { FormUtilityService } from '../../utils/form-utility.service';
import { 
  PACKAGE_FORM_CONFIG, 
  VALIDATION_MESSAGES,
  FORM_FIELDS 
} from '../../constants/package-sorter.constants';
import { FormFieldConfig } from '../../utils/form-field.interface';

@Component({
  selector: 'app-package-sorter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './package-sorter.component.html',
  styleUrls: ['./package-sorter.component.css']
})
export class PackageSorterComponent implements OnInit {
  packageForm!: FormGroup;
  result: SortResult | null = null;
  analysis: PackageAnalysis | null = null;
  submitted = false;

  // Expose configuration for template use
  readonly formConfig: FormFieldConfig[] = PACKAGE_FORM_CONFIG;
  readonly formFields = FORM_FIELDS;

  constructor(
    private packageSorterService: PackageSorterService,
    private formUtilityService: FormUtilityService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.packageForm = this.formUtilityService.createFormFromConfig(PACKAGE_FORM_CONFIG);
  }

  onSubmit(): void {
    this.submitted = true;

    if (!this.formUtilityService.isFormValid(this.packageForm)) {
      this.formUtilityService.markAllFieldsAsTouched(this.packageForm);
      return;
    }

    const formValues = this.formUtilityService.getFormValues<any>(this.packageForm);
    const dimensions: PackageDimensions = {
      width: parseFloat(formValues[FORM_FIELDS.WIDTH]),
      height: parseFloat(formValues[FORM_FIELDS.HEIGHT]),
      length: parseFloat(formValues[FORM_FIELDS.LENGTH]),
      mass: parseFloat(formValues[FORM_FIELDS.MASS])
    };

    this.processPackage(dimensions);
  }

  private processPackage(dimensions: PackageDimensions): void {
    this.result = this.packageSorterService.sort(
      dimensions.width,
      dimensions.height,
      dimensions.length,
      dimensions.mass
    );

    this.analysis = this.packageSorterService.analyzePackage(dimensions);
  }

  getResultMessage(): string {
    return this.result ? this.packageSorterService.getResultMessage(this.result) : '';
  }

  getResultClass(): string {
    return this.result ? this.result.toLowerCase() : '';
  }

  formatNumber(num: number): string {
    return this.packageSorterService.formatNumber(num);
  }

  hasError(field: string): boolean {
    return this.formUtilityService.hasFieldError(this.packageForm, field, this.submitted);
  }

  getErrorMessage(field: string): string {
    return this.formUtilityService.getFieldError(this.packageForm, field, VALIDATION_MESSAGES);
  }

  resetForm(): void {
    this.formUtilityService.resetForm(this.packageForm);
    this.submitted = false;
    this.result = null;
    this.analysis = null;
  }

  // Utility method for template to check if form is ready for submission
  isFormReadyForSubmission(): boolean {
    return this.formUtilityService.isFormValid(this.packageForm);
  }
} 