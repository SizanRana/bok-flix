export const consoleError = (message: string): void => {
  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.error(message);
  }
};
