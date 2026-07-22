export async function retry(action, retries = 3, delayMs = 500) {
  let lastError;

  for (let i = 0; i < retries; i++) {
    try {
      return await action();
    } catch (err) {
      lastError = err;
      await new Promise(res => setTimeout(res, delayMs));
    }
  }

  throw lastError;
}
