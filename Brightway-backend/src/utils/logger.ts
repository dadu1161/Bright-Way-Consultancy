/** Server-side diagnostics only. Never send what this prints to a client. */
export function logError(context: string, error: unknown): void {
  if (error instanceof Error) {
    console.error(`[error] ${context}: ${error.name}: ${error.message}\n${error.stack ?? ''}`);
  } else {
    console.error(`[error] ${context}:`, error);
  }
}
