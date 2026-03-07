import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { FrogColumnComponent } from './features/frog/components/frog-column/frog-column';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, FrogColumnComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    class: 'dashboard-shell'
  }
})
export class App {
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly timeFormatter = new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin',
    hour: '2-digit',
    minute: '2-digit'
  });
  private clockTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly pageTitle = 'Hallway Dashboard';
  protected readonly now = signal(new Date());
  protected readonly currentTimeLabel = computed(() => this.timeFormatter.format(this.now()));
  protected readonly currentTimeIso = computed(() => this.now().toISOString());

  constructor() {
    if (this.isBrowser) {
      this.scheduleNextClockUpdate();
    }

    this.destroyRef.onDestroy(() => {
      this.clearClockTimeout();
    });
  }

  private scheduleNextClockUpdate(): void {
    this.clearClockTimeout();
    const now = new Date();
    this.now.set(now);
    this.clockTimeout = setTimeout(() => {
      this.scheduleNextClockUpdate();
    }, this.getMsUntilNextMinute(now));
  }

  private getMsUntilNextMinute(now: Date): number {
    const nextMinute = new Date(now);
    nextMinute.setSeconds(0, 0);
    nextMinute.setMinutes(nextMinute.getMinutes() + 1);
    return Math.max(1000, nextMinute.getTime() - now.getTime());
  }

  private clearClockTimeout(): void {
    if (this.clockTimeout === null) {
      return;
    }

    clearTimeout(this.clockTimeout);
    this.clockTimeout = null;
  }
}
