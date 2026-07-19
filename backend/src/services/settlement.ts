export interface Balance {
  userId: string;
  amount: number; // positive = owed money, negative = owes money
}

export interface Transaction {
  fromUserId: string;
  toUserId: string;
  amount: number;
}

/**
 * Pure function: given net balances per user, return the minimum
 * set of transactions that settles all debts.
 * No DB, no HTTP — this is what gets exhaustively unit tested.
 */
export function simplifyDebts(balances: Balance[]): Transaction[] {
  throw new Error('not implemented yet');
}