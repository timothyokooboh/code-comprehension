// Build servers and npm consumers do not need contributor Git hooks.
if (!process.env.CI && process.env.NODE_ENV !== 'production' && process.env.HUSKY !== '0') {
  const { default: husky } = await import('husky');
  husky();
}
