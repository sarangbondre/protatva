/**
 * The outbox table is defined once in @protatva/events, beside the event
 * catalog, because the API and the worker both depend on it. Re-exported here
 * so drizzle-kit picks it up from the schema barrel.
 */
export { outbox, platform } from "@protatva/events";
