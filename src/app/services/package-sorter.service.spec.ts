import { TestBed } from '@angular/core/testing';
import { PackageSorterService, PackageDimensions, SortResult } from './package-sorter.service';

describe('PackageSorterService', () => {
  let service: PackageSorterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageSorterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('sort method', () => {
    it('should return STANDARD for normal packages', () => {
      const result = service.sort(10, 10, 10, 5);
      expect(result).toBe('STANDARD');
    });

    it('should return SPECIAL when package is bulky due to volume', () => {
      const result = service.sort(100, 100, 100, 15); // volume = 1,000,000 cm³
      expect(result).toBe('SPECIAL');
    });

    it('should return SPECIAL when package is bulky due to dimension', () => {
      const result = service.sort(150, 10, 10, 15); // width = 150 cm
      expect(result).toBe('SPECIAL');
    });

    it('should return SPECIAL when package is heavy', () => {
      const result = service.sort(10, 10, 10, 20); // mass = 20 kg
      expect(result).toBe('SPECIAL');
    });

    it('should return REJECTED when package is both bulky and heavy', () => {
      const result = service.sort(150, 10, 10, 25); // bulky + heavy
      expect(result).toBe('REJECTED');
    });

    it('should return REJECTED when package has high volume and is heavy', () => {
      const result = service.sort(100, 100, 100, 25); // volume + heavy
      expect(result).toBe('REJECTED');
    });

    describe('edge cases', () => {
      it('should handle exact thresholds correctly', () => {
        expect(service.sort(100, 100, 100, 19)).toBe('SPECIAL'); // exactly at volume threshold, under weight
        expect(service.sort(150, 10, 10, 19)).toBe('SPECIAL'); // exactly at dimension threshold, under weight
        expect(service.sort(10, 10, 10, 20)).toBe('SPECIAL'); // exactly at weight threshold, under size
        expect(service.sort(150, 10, 10, 20)).toBe('REJECTED'); // exactly at both thresholds
      });

      it('should handle values just under thresholds', () => {
        expect(service.sort(99, 99, 99, 19)).toBe('STANDARD'); // just under all thresholds
        expect(service.sort(149, 10, 10, 19)).toBe('STANDARD'); // just under dimension and weight
      });

      it('should handle values just over thresholds', () => {
        expect(service.sort(151, 10, 10, 19)).toBe('SPECIAL'); // just over dimension
        expect(service.sort(10, 10, 10, 21)).toBe('SPECIAL'); // just over weight
        expect(service.sort(151, 10, 10, 21)).toBe('REJECTED'); // just over both
      });

      it('should handle decimal values correctly', () => {
        expect(service.sort(149.9, 10, 10, 19.9)).toBe('STANDARD');
        expect(service.sort(150.1, 10, 10, 19.9)).toBe('SPECIAL');
        expect(service.sort(10, 10, 10, 20.1)).toBe('SPECIAL');
        expect(service.sort(150.1, 10, 10, 20.1)).toBe('REJECTED');
      });

      it('should handle volume edge cases', () => {
        expect(service.sort(99.999, 99.999, 100.003, 15)).toBe('SPECIAL'); // just over volume threshold
        expect(service.sort(99.999, 99.999, 99.999, 15)).toBe('STANDARD'); // just under volume threshold
      });

      it('should handle packages bulky due to volume despite dimensions < 150', () => {
        expect(service.sort(149, 149, 149, 15)).toBe('SPECIAL'); // volume = 3,307,949 > 1M
        expect(service.sort(140, 140, 140, 15)).toBe('SPECIAL'); // volume = 2,744,000 > 1M
      });
    });

    describe('extreme values', () => {
      it('should handle very small values', () => {
        expect(service.sort(0.1, 0.1, 0.1, 0.1)).toBe('STANDARD');
        expect(service.sort(1, 1, 1, 1)).toBe('STANDARD');
      });

      it('should handle very large values', () => {
        expect(service.sort(1000, 1000, 1000, 1000)).toBe('REJECTED');
        expect(service.sort(200, 200, 200, 15)).toBe('SPECIAL'); // very bulky, not heavy
        expect(service.sort(10, 10, 10, 100)).toBe('SPECIAL'); // very heavy, not bulky
      });
    });
  });

  describe('analyzePackage method', () => {
    it('should correctly analyze a standard package', () => {
      const dimensions: PackageDimensions = { width: 10, height: 10, length: 10, mass: 5 };
      const analysis = service.analyzePackage(dimensions);

      expect(analysis.volume).toBe(1000);
      expect(analysis.maxDimension).toBe(10);
      expect(analysis.isBulky).toBe(false);
      expect(analysis.isHeavy).toBe(false);
      expect(analysis.volumeExceeds).toBe(false);
      expect(analysis.dimensionExceeds).toBe(false);
    });

    it('should correctly analyze a bulky package (volume)', () => {
      const dimensions: PackageDimensions = { width: 100, height: 100, length: 100, mass: 15 };
      const analysis = service.analyzePackage(dimensions);

      expect(analysis.volume).toBe(1000000);
      expect(analysis.maxDimension).toBe(100);
      expect(analysis.isBulky).toBe(true);
      expect(analysis.isHeavy).toBe(false);
      expect(analysis.volumeExceeds).toBe(true);
      expect(analysis.dimensionExceeds).toBe(false);
    });

    it('should correctly analyze a bulky package (dimension)', () => {
      const dimensions: PackageDimensions = { width: 150, height: 10, length: 10, mass: 15 };
      const analysis = service.analyzePackage(dimensions);

      expect(analysis.volume).toBe(15000);
      expect(analysis.maxDimension).toBe(150);
      expect(analysis.isBulky).toBe(true);
      expect(analysis.isHeavy).toBe(false);
      expect(analysis.volumeExceeds).toBe(false);
      expect(analysis.dimensionExceeds).toBe(true);
    });

    it('should correctly analyze a heavy package', () => {
      const dimensions: PackageDimensions = { width: 10, height: 10, length: 10, mass: 25 };
      const analysis = service.analyzePackage(dimensions);

      expect(analysis.volume).toBe(1000);
      expect(analysis.maxDimension).toBe(10);
      expect(analysis.isBulky).toBe(false);
      expect(analysis.isHeavy).toBe(true);
      expect(analysis.volumeExceeds).toBe(false);
      expect(analysis.dimensionExceeds).toBe(false);
    });
  });

  describe('utility methods', () => {
    it('should format numbers correctly', () => {
      expect(service.formatNumber(1000)).toBe('1,000');
      expect(service.formatNumber(1000000)).toBe('1,000,000');
      expect(service.formatNumber(1234.56)).toBe('1,235'); // rounds
    });

    it('should validate positive numbers correctly', () => {
      expect(service.isValidPositiveNumber(1)).toBe(true);
      expect(service.isValidPositiveNumber(0.1)).toBe(true);
      expect(service.isValidPositiveNumber('1')).toBe(true);
      expect(service.isValidPositiveNumber('0.1')).toBe(true);
      
      expect(service.isValidPositiveNumber(0)).toBe(false);
      expect(service.isValidPositiveNumber(-1)).toBe(false);
      expect(service.isValidPositiveNumber('abc')).toBe(false);
      expect(service.isValidPositiveNumber('')).toBe(false);
      expect(service.isValidPositiveNumber(null)).toBe(false);
      expect(service.isValidPositiveNumber(undefined)).toBe(false);
    });

    it('should return correct result messages', () => {
      expect(service.getResultMessage('STANDARD')).toBe('📦 STANDARD - Package can be handled normally');
      expect(service.getResultMessage('SPECIAL')).toBe('⚠️ SPECIAL - Package requires special handling');
      expect(service.getResultMessage('REJECTED')).toBe('❌ REJECTED - Package cannot be processed');
    });
  });

  describe('comprehensive edge case testing', () => {
    const testCases: Array<[number, number, number, number, SortResult, string]> = [
      // [width, height, length, mass, expected_result, description]
      [100, 100, 100, 15, 'SPECIAL', 'Exactly 1,000,000 cm³ (volume threshold)'],
      [99, 99, 99, 15, 'STANDARD', 'Just under 1,000,000 cm³ (970,299)'],
      [100, 100, 101, 15, 'SPECIAL', 'Just over 1,000,000 cm³ (1,010,000)'],
      [150, 10, 10, 15, 'SPECIAL', 'Width exactly 150 cm'],
      [10, 150, 10, 15, 'SPECIAL', 'Height exactly 150 cm'],
      [10, 10, 150, 15, 'SPECIAL', 'Length exactly 150 cm'],
      [149, 10, 10, 15, 'STANDARD', 'Width just under 150 cm (149)'],
      [151, 10, 10, 15, 'SPECIAL', 'Width just over 150 cm (151)'],
      [10, 10, 10, 20, 'SPECIAL', 'Mass exactly 20 kg'],
      [10, 10, 10, 19.9, 'STANDARD', 'Mass just under 20 kg (19.9)'],
      [10, 10, 10, 20.1, 'SPECIAL', 'Mass just over 20 kg (20.1)'],
      [150, 10, 10, 20, 'REJECTED', 'Both dimension and mass at exact thresholds'],
      [100, 100, 100, 20, 'REJECTED', 'Volume threshold + mass threshold'],
      [151, 10, 10, 21, 'REJECTED', 'Both over thresholds'],
      [149, 10, 10, 19, 'STANDARD', 'Both just under thresholds'],
      [149, 149, 149, 15, 'SPECIAL', 'Volume exceeds despite dimensions < 150'],
      [1, 1, 1, 1, 'STANDARD', 'Minimum practical values'],
      [0.1, 0.1, 0.1, 0.1, 'STANDARD', 'Very small decimal values'],
      [1000, 1000, 1000, 1000, 'REJECTED', 'Very large values (both bulky and heavy)']
    ];

    testCases.forEach(([width, height, length, mass, expected, description]) => {
      it(`should handle: ${description}`, () => {
        const result = service.sort(width, height, length, mass);
        expect(result).toBe(expected);
      });
    });
  });
}); 