import {
  createBeat81TimeWindow,
  filterBeat81EventsToTimeWindow,
  shouldContinueBeat81Paging
} from '../../shared/beat81-time-window';
import { describe, expect, it } from 'vitest';

describe('beat81-time-window', () => {
  it('creates a 14 day time window from the request timestamp', () => {
    const window = createBeat81TimeWindow('2026-03-06T17:00:00.000Z', 14);

    expect(window).not.toBeNull();
    expect(window?.startMs).toBe(Date.parse('2026-03-06T17:00:00.000Z'));
    expect(window?.endMs).toBe(Date.parse('2026-03-20T17:00:00.000Z'));
  });

  it('filters out booked and unbooked events outside the requested window', () => {
    const window = createBeat81TimeWindow('2026-03-06T17:00:00.000Z', 14);
    const items = [
      { id: 'before', startsAt: '2026-03-05T20:00:00.000Z', isBooked: false },
      { id: 'inside-open', startsAt: '2026-03-10T20:00:00.000Z', isBooked: false },
      { id: 'inside-booked', startsAt: '2026-03-15T18:30:00.000Z', isBooked: true },
      { id: 'after', startsAt: '2026-03-21T10:00:00.000Z', isBooked: true }
    ];

    expect(filterBeat81EventsToTimeWindow(items, window).map((item) => item.id)).toEqual([
      'inside-open',
      'inside-booked'
    ]);
  });

  it('keeps paging until the last event on the page crosses the window end', () => {
    const window = createBeat81TimeWindow('2026-03-06T17:00:00.000Z', 14);
    const earlyPage = Array.from({ length: 3 }, (_, index) => ({
      startsAt: `2026-03-${String(index + 7).padStart(2, '0')}T18:30:00.000Z`
    }));
    const coveringPage = [
      { startsAt: '2026-03-18T18:30:00.000Z' },
      { startsAt: '2026-03-21T06:35:00.000Z' }
    ];

    expect(shouldContinueBeat81Paging(earlyPage, 3, window)).toBe(true);
    expect(shouldContinueBeat81Paging(coveringPage, 2, window)).toBe(false);
  });
});
