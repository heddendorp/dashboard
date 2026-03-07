import { PLATFORM_ID } from '@angular/core';
import { getTestBed, TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { App } from './app';

getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }]
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('formats the current Berlin time and updates at the next minute', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-06T17:34:20.000Z'));

    const app = TestBed.runInInjectionContext(() => new App());
    const appState = app as never as {
      currentTimeLabel: () => string;
      clearClockTimeout: () => void;
    };

    expect(appState.currentTimeLabel()).toBe('18:34');
    vi.advanceTimersByTime(40_000);
    expect(appState.currentTimeLabel()).toBe('18:35');
    appState.clearClockTimeout();
  });
});
