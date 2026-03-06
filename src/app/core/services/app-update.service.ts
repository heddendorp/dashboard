import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AppUpdateService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly swUpdate = inject(SwUpdate);

  private readonly checkForUpdateIntervalMs = 5 * 60 * 1000;

  private readonly subscriptions = new Subscription();
  private checkForUpdateTimer: ReturnType<typeof setInterval> | null = null;
  private started = false;

  start(): void {
    if (this.started || !isPlatformBrowser(this.platformId) || !this.swUpdate.isEnabled) {
      return;
    }

    this.started = true;
    this.subscriptions.add(
      this.swUpdate.versionUpdates.subscribe((event) => this.handleVersionEvent(event))
    );
    this.subscriptions.add(this.swUpdate.unrecoverable.subscribe(() => this.reload()));

    void this.checkForUpdate();
    this.checkForUpdateTimer = setInterval(() => {
      void this.checkForUpdate();
    }, this.checkForUpdateIntervalMs);

    this.destroyRef.onDestroy(() => {
      if (this.checkForUpdateTimer !== null) {
        clearInterval(this.checkForUpdateTimer);
      }

      this.subscriptions.unsubscribe();
    });
  }

  private handleVersionEvent(event: VersionEvent): void {
    if (event.type === 'VERSION_INSTALLATION_FAILED') {
      console.error('Service worker update installation failed.', event.error);
      return;
    }

    if (event.type === 'VERSION_READY') {
      this.reload();
    }
  }

  private async checkForUpdate(): Promise<void> {
    try {
      await this.swUpdate.checkForUpdate();
    } catch {
      return;
    }
  }

  private reload(): void {
    this.document.defaultView?.location.reload();
  }
}
