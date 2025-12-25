import { index, integer, real, sqliteTable, text, unique } from 'drizzle-orm/sqlite-core';

export const appState = sqliteTable('app_state', {
  key: text('key').primaryKey().notNull(),
  value: text('value'),
});
