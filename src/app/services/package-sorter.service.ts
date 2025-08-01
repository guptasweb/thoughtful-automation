import { Injectable } from '@angular/core';
import { PACKAGE_THRESHOLDS, RESULT_MESSAGES } from '../constants/package-sorter.constants';

export interface PackageDimensions {
  width: number;
  height: number;
  length: number;
  mass: number;
}

export interface PackageAnalysis {
  volume: number;
  maxDimension: number;
  isBulky: boolean;
  isHeavy: boolean;
  volumeExceeds: boolean;
  dimensionExceeds: boolean;
}

export type SortResult = 'STANDARD' | 'SPECIAL' | 'REJECTED';

@Injectable({
  providedIn: 'root'
})
export class PackageSorterService {

  /**
   * Core sorting function as per requirements
   * @param width Width in centimeters
   * @param height Height in centimeters
   * @param length Length in centimeters
   * @param mass Mass in kilograms
   * @returns Stack name: 'STANDARD', 'SPECIAL', or 'REJECTED'
   */
  sort(width: number, height: number, length: number, mass: number): SortResult {
    const volume = width * height * length;
    const isBulky = volume >= PACKAGE_THRESHOLDS.BULKY_VOLUME || 
                   width >= PACKAGE_THRESHOLDS.BULKY_DIMENSION || 
                   height >= PACKAGE_THRESHOLDS.BULKY_DIMENSION || 
                   length >= PACKAGE_THRESHOLDS.BULKY_DIMENSION;
    const isHeavy = mass >= PACKAGE_THRESHOLDS.HEAVY_MASS;
    
    if (isBulky && isHeavy) {
      return 'REJECTED';
    } else if (isBulky || isHeavy) {
      return 'SPECIAL';
    } else {
      return 'STANDARD';
    }
  }

  /**
   * Analyzes package properties
   */
  analyzePackage(dimensions: PackageDimensions): PackageAnalysis {
    const { width, height, length, mass } = dimensions;
    const volume = width * height * length;
    
    return {
      volume,
      maxDimension: Math.max(width, height, length),
      isBulky: volume >= PACKAGE_THRESHOLDS.BULKY_VOLUME || 
              width >= PACKAGE_THRESHOLDS.BULKY_DIMENSION || 
              height >= PACKAGE_THRESHOLDS.BULKY_DIMENSION || 
              length >= PACKAGE_THRESHOLDS.BULKY_DIMENSION,
      isHeavy: mass >= PACKAGE_THRESHOLDS.HEAVY_MASS,
      volumeExceeds: volume >= PACKAGE_THRESHOLDS.BULKY_VOLUME,
      dimensionExceeds: width >= PACKAGE_THRESHOLDS.BULKY_DIMENSION || 
                       height >= PACKAGE_THRESHOLDS.BULKY_DIMENSION || 
                       length >= PACKAGE_THRESHOLDS.BULKY_DIMENSION
    };
  }

  /**
   * Gets result message for display
   */
  getResultMessage(result: SortResult): string {
    return RESULT_MESSAGES[result];
  }

  /**
   * Formats number with thousands separator
   */
  formatNumber(num: number): string {
    return new Intl.NumberFormat().format(Math.round(num));
  }

  /**
   * Validates if a value is a valid positive number
   */
  isValidPositiveNumber(value: any): boolean {
    const num = parseFloat(value);
    return !isNaN(num) && num > 0;
  }
} 