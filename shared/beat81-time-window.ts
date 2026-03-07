export interface Beat81WindowedEvent {
  startsAt: string;
}

export interface Beat81TimeWindow {
  startMs: number;
  endMs: number | null;
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function createBeat81TimeWindow(
  startsAt: string,
  windowDays: number | undefined
): Beat81TimeWindow | null {
  const startMs = Date.parse(startsAt);
  if (!Number.isFinite(startMs)) {
    return null;
  }

  if (typeof windowDays !== 'number' || !Number.isInteger(windowDays) || windowDays <= 0) {
    return { startMs, endMs: null };
  }

  return {
    startMs,
    endMs: startMs + windowDays * MS_PER_DAY
  };
}

export function filterBeat81EventsToTimeWindow<T extends Beat81WindowedEvent>(
  items: readonly T[],
  window: Beat81TimeWindow | null
): T[] {
  if (!window) {
    return [...items];
  }

  return items.filter((item) => {
    const startsAtMs = Date.parse(item.startsAt);
    if (!Number.isFinite(startsAtMs)) {
      return false;
    }

    if (startsAtMs < window.startMs) {
      return false;
    }

    return window.endMs === null ? true : startsAtMs < window.endMs;
  });
}

export function shouldContinueBeat81Paging<T extends Beat81WindowedEvent>(
  pageItems: readonly T[],
  pageSize: number,
  window: Beat81TimeWindow | null
): boolean {
  if (!window?.endMs || pageItems.length === 0 || pageItems.length < pageSize) {
    return false;
  }

  const lastPageItem = pageItems[pageItems.length - 1];
  const lastStartsAtMs = Date.parse(lastPageItem.startsAt);

  if (!Number.isFinite(lastStartsAtMs)) {
    return false;
  }

  return lastStartsAtMs < window.endMs;
}
