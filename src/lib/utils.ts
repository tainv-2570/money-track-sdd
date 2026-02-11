export function handleError(error: unknown) {
  if (error instanceof Error) {
    // You can extend this to log to a service, etc.
    console.error(error.message);
    return error.message;
  }
  return 'Unknown error';
}
