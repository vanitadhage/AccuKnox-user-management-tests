# AccuKnox User Management Tests (JavaScript)

Author: **Vanita Dhage**

Automated Playwright E2E tests for the OrangeHRM User Management module.

## ⚙️ Setup (Windows)

1. Install Node.js LTS from https://nodejs.org/
2. Open Command Prompt and go to project directory
   ```bash
   cd AccuKnox-user-management-tests
   ```
3. Install dependencies:
   ```bash
   npm install
   npx playwright install
   ```

## ▶️ Run Tests (headed - visible browser)
```bash
npx playwright test --headed
# or
npm run test:headed
```

## ▶️ Run All Tests (headless)
```bash
npx playwright test
```

## Project Structure
```
pages/                # Page Object Model files
tests/                # Playwright test files (.spec.js)
package.json
README.md
TestCases_Manual.xlsx # Manual test cases + Bugs sheet
```

## Scenarios Covered
1. Login to OrangeHRM  
2. Navigate to Admin Module  
3. Add New User  
4. Search User  
5. Delete User

---
GitHub: https://github.com/vanitadhage/AccuKnox-user-management-tests
