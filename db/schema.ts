import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';

export const records = sqliteTable('crm_records', {
  kind: text('kind').notNull(),
  id: text('id').notNull(),
  data: text('data').notNull(),
  version: integer('version').notNull()
}, table => [primaryKey({columns:[table.kind,table.id]})]);
