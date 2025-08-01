import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { PackageSorterComponent } from './package-sorter.component';
import { PackageSorterService } from '../../services/package-sorter.service';

describe('PackageSorterComponent', () => {
  let component: PackageSorterComponent;
  let fixture: ComponentFixture<PackageSorterComponent>;
  let service: PackageSorterService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, PackageSorterComponent],
      providers: [PackageSorterService]
    }).compileComponents();

    fixture = TestBed.createComponent(PackageSorterComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(PackageSorterService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Form Initialization', () => {
    it('should initialize form with empty values', () => {
      expect(component.packageForm.get('width')?.value).toBe('');
      expect(component.packageForm.get('height')?.value).toBe('');
      expect(component.packageForm.get('length')?.value).toBe('');
      expect(component.packageForm.get('mass')?.value).toBe('');
    });

    it('should have required validators on all fields', () => {
      const form = component.packageForm;
      expect(form.get('width')?.hasError('required')).toBe(true);
      expect(form.get('height')?.hasError('required')).toBe(true);
      expect(form.get('length')?.hasError('required')).toBe(true);
      expect(form.get('mass')?.hasError('required')).toBe(true);
    });

    it('should have min validators on all fields', () => {
      component.packageForm.patchValue({
        width: 0,
        height: 0,
        length: 0,
        mass: 0
      });

      expect(component.packageForm.get('width')?.hasError('min')).toBe(true);
      expect(component.packageForm.get('height')?.hasError('min')).toBe(true);
      expect(component.packageForm.get('length')?.hasError('min')).toBe(true);
      expect(component.packageForm.get('mass')?.hasError('min')).toBe(true);
    });
  });

  describe('Form Validation', () => {
    it('should be invalid when form is empty', () => {
      expect(component.packageForm.valid).toBe(false);
    });

    it('should be valid when all fields have positive values', () => {
      component.packageForm.patchValue({
        width: 10,
        height: 10,
        length: 10,
        mass: 5
      });

      expect(component.packageForm.valid).toBe(true);
    });

    it('should be invalid when any field has zero or negative value', () => {
      component.packageForm.patchValue({
        width: 0,
        height: 10,
        length: 10,
        mass: 5
      });

      expect(component.packageForm.valid).toBe(false);
    });

    it('should show error messages for invalid fields', () => {
      component.submitted = true;
      
      expect(component.hasError('width')).toBe(true);
      expect(component.getErrorMessage('width')).toBe('width is required');

      component.packageForm.patchValue({ width: 0 });
      expect(component.hasError('width')).toBe(true);
      expect(component.getErrorMessage('width')).toBe('width must be greater than 0');
    });
  });

  describe('Form Submission', () => {
    it('should not process invalid form', () => {
      spyOn(service, 'sort');
      
      component.onSubmit();
      
      expect(component.submitted).toBe(true);
      expect(service.sort).not.toHaveBeenCalled();
      expect(component.result).toBeNull();
      expect(component.analysis).toBeNull();
    });

    it('should process valid form and call service methods', () => {
      spyOn(service, 'sort').and.returnValue('STANDARD');
      spyOn(service, 'analyzePackage').and.returnValue({
        volume: 1000,
        maxDimension: 10,
        isBulky: false,
        isHeavy: false,
        volumeExceeds: false,
        dimensionExceeds: false
      });

      component.packageForm.patchValue({
        width: 10,
        height: 10,
        length: 10,
        mass: 5
      });

      component.onSubmit();

      expect(service.sort).toHaveBeenCalledWith(10, 10, 10, 5);
      expect(service.analyzePackage).toHaveBeenCalledWith({
        width: 10,
        height: 10,
        length: 10,
        mass: 5
      });
      expect(component.result).toBe('STANDARD');
      expect(component.analysis).toBeTruthy();
    });

    it('should handle string values correctly', () => {
      spyOn(service, 'sort').and.returnValue('SPECIAL');
      spyOn(service, 'analyzePackage').and.returnValue({
        volume: 15000,
        maxDimension: 150,
        isBulky: true,
        isHeavy: false,
        volumeExceeds: false,
        dimensionExceeds: true
      });

      // Set string values (as would come from HTML inputs)
      component.packageForm.patchValue({
        width: '150',
        height: '10',
        length: '10',
        mass: '15'
      });

      component.onSubmit();

      // Should convert to numbers
      expect(service.sort).toHaveBeenCalledWith(150, 10, 10, 15);
    });
  });

  describe('Result Display', () => {
    beforeEach(() => {
      component.packageForm.patchValue({
        width: 10,
        height: 10,
        length: 10,
        mass: 5
      });
    });

    it('should display STANDARD result correctly', () => {
      spyOn(service, 'sort').and.returnValue('STANDARD');
      spyOn(service, 'getResultMessage').and.returnValue('📦 STANDARD - Package can be handled normally');
      spyOn(service, 'analyzePackage').and.returnValue({
        volume: 1000,
        maxDimension: 10,
        isBulky: false,
        isHeavy: false,
        volumeExceeds: false,
        dimensionExceeds: false
      });

      component.onSubmit();

      expect(component.getResultMessage()).toBe('📦 STANDARD - Package can be handled normally');
      expect(component.getResultClass()).toBe('standard');
    });

    it('should display SPECIAL result correctly', () => {
      spyOn(service, 'sort').and.returnValue('SPECIAL');
      spyOn(service, 'getResultMessage').and.returnValue('⚠️ SPECIAL - Package requires special handling');
      spyOn(service, 'analyzePackage').and.returnValue({
        volume: 15000,
        maxDimension: 150,
        isBulky: true,
        isHeavy: false,
        volumeExceeds: false,
        dimensionExceeds: true
      });

      component.onSubmit();

      expect(component.getResultMessage()).toBe('⚠️ SPECIAL - Package requires special handling');
      expect(component.getResultClass()).toBe('special');
    });

    it('should display REJECTED result correctly', () => {
      spyOn(service, 'sort').and.returnValue('REJECTED');
      spyOn(service, 'getResultMessage').and.returnValue('❌ REJECTED - Package cannot be processed');
      spyOn(service, 'analyzePackage').and.returnValue({
        volume: 15000,
        maxDimension: 150,
        isBulky: true,
        isHeavy: true,
        volumeExceeds: false,
        dimensionExceeds: true
      });

      component.onSubmit();

      expect(component.getResultMessage()).toBe('❌ REJECTED - Package cannot be processed');
      expect(component.getResultClass()).toBe('rejected');
    });
  });

  describe('Analysis Display', () => {
    it('should format numbers correctly', () => {
      spyOn(service, 'formatNumber').and.returnValue('1,000');
      
      expect(component.formatNumber(1000)).toBe('1,000');
      expect(service.formatNumber).toHaveBeenCalledWith(1000);
    });
  });

  describe('Error Handling', () => {
    it('should handle hasError method correctly', () => {
      // Initially, no errors shown
      expect(component.hasError('width')).toBe(false);

      // After submission with invalid form
      component.onSubmit();
      expect(component.hasError('width')).toBe(true);

      // When field is touched
      component.packageForm.get('width')?.markAsTouched();
      expect(component.hasError('width')).toBe(true);

      // When field is dirty
      component.submitted = false;
      component.packageForm.get('width')?.markAsDirty();
      expect(component.hasError('width')).toBe(true);
    });

    it('should return correct error messages', () => {
      component.packageForm.get('width')?.setErrors({ required: true });
      expect(component.getErrorMessage('width')).toBe('width is required');

      component.packageForm.get('width')?.setErrors({ min: true });
      expect(component.getErrorMessage('width')).toBe('width must be greater than 0');

      component.packageForm.get('width')?.setErrors(null);
      expect(component.getErrorMessage('width')).toBe('');
    });
  });

  describe('Integration Tests', () => {
    it('should complete full workflow for STANDARD package', () => {
      component.packageForm.patchValue({
        width: 10,
        height: 10,
        length: 10,
        mass: 5
      });

      component.onSubmit();

      expect(component.result).toBe('STANDARD');
      expect(component.analysis?.volume).toBe(1000);
      expect(component.analysis?.isBulky).toBe(false);
      expect(component.analysis?.isHeavy).toBe(false);
    });

    it('should complete full workflow for SPECIAL package (bulky)', () => {
      component.packageForm.patchValue({
        width: 150,
        height: 10,
        length: 10,
        mass: 15
      });

      component.onSubmit();

      expect(component.result).toBe('SPECIAL');
      expect(component.analysis?.volume).toBe(15000);
      expect(component.analysis?.isBulky).toBe(true);
      expect(component.analysis?.isHeavy).toBe(false);
      expect(component.analysis?.dimensionExceeds).toBe(true);
    });

    it('should complete full workflow for SPECIAL package (heavy)', () => {
      component.packageForm.patchValue({
        width: 10,
        height: 10,
        length: 10,
        mass: 25
      });

      component.onSubmit();

      expect(component.result).toBe('SPECIAL');
      expect(component.analysis?.volume).toBe(1000);
      expect(component.analysis?.isBulky).toBe(false);
      expect(component.analysis?.isHeavy).toBe(true);
    });

    it('should complete full workflow for REJECTED package', () => {
      component.packageForm.patchValue({
        width: 150,
        height: 10,
        length: 10,
        mass: 25
      });

      component.onSubmit();

      expect(component.result).toBe('REJECTED');
      expect(component.analysis?.volume).toBe(15000);
      expect(component.analysis?.isBulky).toBe(true);
      expect(component.analysis?.isHeavy).toBe(true);
    });
  });
}); 