/**
 * Barrel for drizzle-kit only. Each module owns its own schema file and its
 * own Postgres schema; nothing here grants a module access to another's
 * tables. If you find yourself importing another module's table in a query,
 * subscribe to its events or call its service instead.
 */
export * from "./platform.schema";
export * from "../../modules/identity/identity.schema";
export * from "../../modules/waitlist/waitlist.schema";
