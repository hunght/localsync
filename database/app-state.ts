import { eq } from 'drizzle-orm';
import { getLocales } from 'expo-localization';

import { db } from '@/database/db';
import * as schema from '@/db/schema';

import { safeParseEasyScheduleNotificationData } from '@/lib/json-parse';


import { translationObject } from '@/localization/translations';

const EASY_REMINDER_ENABLED_KEY = 'easyScheduleReminderEnabled';

export async function getAppState(key: string): Promise<string | null> {
  const result = await db
    .select({ value: schema.appState.value })
    .from(schema.appState)
    .where(eq(schema.appState.key, key))
    .limit(1);

  return result[0]?.value ?? null;
}

export async function setAppState(key: string, value: string): Promise<void> {
  await db.insert(schema.appState).values({ key, value }).onConflictDoUpdate({
    target: schema.appState.key,
    set: { value },
  });
}

export async function getEasyReminderState(): Promise<boolean> {
  const value = await getAppState(EASY_REMINDER_ENABLED_KEY);
  return value === 'true';
}
