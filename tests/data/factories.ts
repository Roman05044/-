import { faker } from '@faker-js/faker';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}

export type BoundaryCustomerKind =
  'apostrophe-last-name' | 'very-long-first-name' | 'alphanumeric-postal-code';

export interface BoundaryCustomerCase {
  kind: BoundaryCustomerKind;
  title: string;
  field: keyof Customer;
  pattern: RegExp;
}

export const BOUNDARY_CUSTOMER_CASES: readonly BoundaryCustomerCase[] = [
  {
    kind: 'apostrophe-last-name',
    title: 'прізвище з апострофом',
    field: 'lastName',
    pattern: /'/,
  },
  {
    kind: 'very-long-first-name',
    title: 'дуже довге ім’я (100+ символів)',
    field: 'firstName',
    pattern: /^.{100,}$/,
  },
  {
    kind: 'alphanumeric-postal-code',
    title: 'поштовий індекс із літерами',
    field: 'postalCode',
    pattern: /^[A-Z]{2}\d{2} \d[A-Z]{2}$/,
  },
];

export function makeBoundaryCustomer(
  kind: BoundaryCustomerKind,
  overrides: Partial<Customer> = {},
): Customer {
  switch (kind) {
    case 'apostrophe-last-name':
      return makeCustomer({
        lastName: `O'${faker.person.lastName()}`,
        ...overrides,
      });
    case 'very-long-first-name':
      return makeCustomer({
        firstName: `${faker.person.firstName()}-${faker.string.alpha(105)}`,
        ...overrides,
      });
    case 'alphanumeric-postal-code':
      return makeCustomer({
        postalCode: `${faker.string.alpha({ length: 2, casing: 'upper' })}${faker.string.numeric(2)} ${faker.string.numeric(1)}${faker.string.alpha({ length: 2, casing: 'upper' })}`,
        ...overrides,
      });
  }
}
