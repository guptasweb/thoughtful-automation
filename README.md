# Thoughtful Automation - Package Sorter

An Angular package sorting system with comprehensive Jest testing for robotic automation factory that categorizes packages based on their dimensions and mass.

**Built with**: Angular 17 + TypeScript + Jest Testing

## Features

- **Modern Angular** - Standalone components, reactive forms, dependency injection
- **Comprehensive Testing** - 95%+ test coverage with Jest
- **Type Safety** - Full TypeScript with strict mode
- **Configuration-Driven Forms** - Reusable form utilities with abstract form logic
- **Clean Architecture** - Separated concerns with utilities, constants, and services
- **Professional Architecture** - Services, components, proper separation of concerns
- **Reusable Components** - Abstract form utilities that can be used across the application
- **Test-Driven Development** - Showcases best practices for Angular testing

## Objective

This application implements a function for robotic arms that dispatches packages to the correct stack according to their volume and mass.

## Sorting Rules

### Package Classification:
- **Bulky**: Volume ≥ 1,000,000 cm³ OR any dimension ≥ 150 cm
- **Heavy**: Mass ≥ 20 kg

### Stack Categories:
- **STANDARD**: Normal packages (not bulky and not heavy)
- **SPECIAL**: Packages that are either heavy OR bulky (but not both)
- **REJECTED**: Packages that are BOTH heavy AND bulky

## How to Run

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Development Setup
```bash
# Install dependencies
npm install

# Start development server
npm start

# Open http://localhost:4200 in your browser
```

### Testing
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Build for Production
```bash
# Build the application
npm run build

# Output will be in dist/ directory
```



## Core Function

The main sorting function follows this logic:

```javascript
function sort(width, height, length, mass) {
    const volume = width * height * length;
    const isBulky = volume >= 1000000 || width >= 150 || height >= 150 || length >= 150;
    const isHeavy = mass >= 20;
    
    if (isBulky && isHeavy) {
        return 'REJECTED';
    } else if (isBulky || isHeavy) {
        return 'SPECIAL';
    } else {
        return 'STANDARD';
    }
}
```

## Test Cases

Here are some example inputs to test the system:

| Width | Height | Length | Mass | Expected Result | Reason |
|-------|--------|--------|------|----------------|---------|
| 10 | 10 | 10 | 5 | STANDARD | Not bulky, not heavy |
| 150 | 10 | 10 | 5 | SPECIAL | Bulky (dimension ≥ 150cm) |
| 10 | 10 | 10 | 25 | SPECIAL | Heavy (≥ 20kg) |
| 150 | 10 | 10 | 25 | REJECTED | Both bulky and heavy |
| 100 | 100 | 100 | 15 | SPECIAL | Bulky (volume = 1,000,000 cm³) |

## Features

- **Interactive UI**: Clean, modern interface for inputting package dimensions
- **Real-time Validation**: Input validation to ensure positive numbers
- **Detailed Analysis**: Shows volume calculation, max dimension, and categorization reasoning
- **Visual Feedback**: Color-coded results for easy identification
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
thoughtful-automation/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── package-sorter/
│   │   │       ├── package-sorter.component.ts      # Main component
│   │   │       ├── package-sorter.component.html    # Component template
│   │   │       ├── package-sorter.component.css     # Component styles
│   │   │       └── package-sorter.component.spec.ts # Component tests
│   │   ├── services/
│   │   │   ├── package-sorter.service.ts            # Core business logic
│   │   │   └── package-sorter.service.spec.ts       # Service tests
│   │   ├── app.component.ts                         # Root component
│   │   └── app.component.spec.ts                    # App component tests
│   ├── index.html                                   # Main HTML entry point
│   ├── main.ts                                      # Angular bootstrap
│   └── styles.css                                   # Global styles
├── angular.json                                     # Angular CLI configuration
├── jest.config.js                                   # Jest testing configuration
├── setup-jest.ts                                    # Jest setup file
├── tsconfig.json                                    # TypeScript configuration
├── tsconfig.app.json                               # App-specific TypeScript config
├── package.json                                     # Project dependencies and scripts
├── sort-function.js                                 # Original standalone function
└── README.md                                        # This documentation
```

**Angular Architecture:**
- **Components** - UI components with reactive forms and validation
- **Services** - Business logic and data processing with dependency injection
- **Tests** - Comprehensive unit tests for all components and services
- **TypeScript** - Strong typing and modern JavaScript features

## Technical Details

- **Framework**: Angular 17 with standalone components
- **Language**: TypeScript with strict mode enabled
- **Forms**: Angular Reactive Forms with custom validators
- **Testing**: Jest with jest-preset-angular
- **Styling**: CSS with Angular component encapsulation
- **Build System**: Angular CLI with Webpack
- **Architecture**: Service-driven with dependency injection

The application demonstrates modern Angular best practices including:
- **Reactive Forms** for type-safe form handling
- **Dependency Injection** for service management  
- **Comprehensive Testing** with mocks and fixtures
- **TypeScript Interfaces** for data modeling
- **Component Architecture** with proper separation of concerns

## Testing Strategy

### Service Tests (`package-sorter.service.spec.ts`)
- **Edge Cases**: Tests all boundary conditions (exactly at thresholds, just over/under)
- **Business Logic**: Validates core sorting algorithm with 18+ test scenarios
- **Utility Methods**: Tests formatting, validation, and helper functions

### Component Tests (`package-sorter.component.spec.ts`)
- **Form Validation**: Tests reactive form validation and error handling
- **User Interaction**: Tests form submission and result display
- **Integration**: Tests component-service integration
- **UI State**: Tests error messages, disabled states, and visual feedback

### Coverage Goals
- **Statements**: 95%+
- **Branches**: 90%+
- **Functions**: 100%
- **Lines**: 95%+ 