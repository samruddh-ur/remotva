// Shared result type for auth form server actions (used with useActionState).
export type AuthState = {
  error?: string;
  message?: string;
} | undefined;
