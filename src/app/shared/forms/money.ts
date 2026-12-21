import { pattern, required, type SchemaPath } from '@angular/forms/signals';

/** A positive decimal as typed; the backend checks the currency's decimals and limits. */
export const AMOUNT_PATTERN = /^\d+(\.\d+)?$/;
export const AMOUNT_MESSAGE = 'Enter an amount such as 2500 or 2500.50.';

/** A blank amount passes unless `required`, so optional amounts can stay empty. */
export function amountRules(path: SchemaPath<string>, options: { required?: boolean } = {}): void {
  if (options.required) {
    required(path, { message: 'Enter an amount.' });
  }
  pattern(path, AMOUNT_PATTERN, { message: AMOUNT_MESSAGE });
}

export function currencyRules(path: SchemaPath<string>): void {
  required(path, { message: 'Enter a currency code, for example EUR.' });
  pattern(path, /^[A-Za-z]{3}$/, {
    message: 'Use a three-letter currency code, for example EUR.',
  });
}
