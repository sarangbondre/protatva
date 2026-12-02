// Vercel routes every /api/* request here. The work is in src/vercel.ts,
// compiled by `nest build` first: Nest's dependency injection needs
// emitDecoratorMetadata, which tsc emits and Vercel's bundler does not.
export { default } from "../dist/vercel.js";
