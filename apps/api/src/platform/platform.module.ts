import { Global, Module } from "@nestjs/common";
import { DbService } from "./db/db.service";
import { OutboxService } from "./outbox/outbox.service";

/**
 * Infrastructure every module may use: the database handle and the outbox.
 * Nothing domain-specific belongs here.
 */
@Global()
@Module({
  providers: [DbService, OutboxService],
  exports: [DbService, OutboxService],
})
export class PlatformModule {}
