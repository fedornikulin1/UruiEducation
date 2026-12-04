import { Platform } from 'react-native';
import type { SchoolEvent } from './demo';

export async function calendarRequest(token: string, event?: SchoolEvent): Promise<SchoolEvent[]> {
  const base = process.env.EXPO_PUBLIC_STUDY_CHAT_URL || (Platform.OS === 'web' ? 'http://127.0.0.1:8765' : '');
  if (!base) throw new Error('Укажите адрес сервера приложения.');
  const url = new URL('/api/calendar', base);
  if (url.protocol !== 'https:' && !['127.0.0.1','localhost'].includes(url.hostname))
    throw new Error('Для подключения требуется HTTPS.');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url.toString(), { method: 'POST', signal: controller.signal,
      headers: {'Content-Type':'application/json', Authorization:'Bearer ' + token},
      body: JSON.stringify(event ? { action:'add', event } : { action:'list' }) });
    if (response.status === 403) throw new Error('Получите новый код через /link_calendar.');
    if (!response.ok) throw new Error('Календарь сервера сейчас недоступен.');
    return (await response.json()).events;
  } finally {
    clearTimeout(timer);
  }
}

