# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: BankAccount.spec.js >> rejects a negative withdrawal and leaves the balance unchanged
- Location: BankAccount.spec.js:19:1

# Error details

```
Error: expect(received).toThrow(expected)

Expected substring: "Withdrawal amount must be positive"

Received function did not throw
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const BankAccount = require('./BankAccount');
  3  | 
  4  | test('withdraws a standard amount', () => {
  5  |   const account = new BankAccount('Alex', 500);
  6  | 
  7  |   account.withdraw(150);
  8  | 
  9  |   expect(account.getBalance()).toBe(350);
  10 | });
  11 | 
  12 | test('prevents an overdraw and leaves the balance unchanged', () => {
  13 |   const account = new BankAccount('Alex', 500);
  14 | 
  15 |   expect(() => account.withdraw(600)).toThrow('Insufficient funds');
  16 |   expect(account.getBalance()).toBe(500);
  17 | });
  18 | 
  19 | test('rejects a negative withdrawal and leaves the balance unchanged', () => {
  20 |   const account = new BankAccount('Alex', 500);
  21 | 
> 22 |   expect(() => account.withdraw(-50)).toThrow(
     |                                       ^ Error: expect(received).toThrow(expected)
  23 |     'Withdrawal amount must be positive'
  24 |   );
  25 |   expect(account.getBalance()).toBe(500);
  26 | });
```