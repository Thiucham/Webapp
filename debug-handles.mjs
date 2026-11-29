setInterval(
  () =>
    console.error(
      "[alive]",
      process._getActiveHandles?.().map((h) => h?.constructor?.name),
    ),
  3000,
).unref();
