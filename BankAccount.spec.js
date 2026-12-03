const { test, expect } = require('@playwright/test');
const BankAccount = require('./BankAccount');

test('withdraws a standard amount', () => {
  const account = new BankAccount('Alex', 500);

  account.withdraw(150);

  expect(account.getBalance()).toBe(350);
});

test('prevents an overdraw and leaves the balance unchanged', () => {
  const account = new BankAccount('Alex', 500);

  expect(() => account.withdraw(600)).toThrow('Insufficient funds');
  expect(account.getBalance()).toBe(500);
});

test('rejects a negative withdrawal and leaves the balance unchanged', () => {
  const account = new BankAccount('Alex', 500);

  expect(() => account.withdraw(-50)).toThrow(
    'Withdrawal amount must be positive'
  );
  expect(account.getBalance()).toBe(500);
});