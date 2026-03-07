// @vitest-environment jsdom

import { signal } from '@angular/core';
import { getTestBed, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DataDashboardService } from '../../services/data-dashboard.service';
import { DataColumnComponent } from './data-column';

getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());

describe('DataColumnComponent', () => {
  const routerStub = {
    navigateByUrl: vi.fn().mockResolvedValue(true)
  };
  const dataDashboardServiceStub = {
    dashboardResource: {
      isLoading: () => false,
      error: () => null,
      reload: vi.fn()
    },
    calendarDetailResource: {
      reload: vi.fn()
    },
    beat81DetailResource: {
      reload: vi.fn()
    },
    calendarEvents: signal([]),
    beat81Events: signal([]),
    health: signal([]),
    calendarDetailEvents: signal([]),
    reloadAll: vi.fn()
  };

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      providers: [
        {
          provide: Router,
          useValue: routerStub
        },
        {
          provide: DataDashboardService,
          useValue: dataDashboardServiceStub
        }
      ]
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('navigates to the calendar detail route when the tile is clicked', () => {
    const component = TestBed.runInInjectionContext(() => new DataColumnComponent());

    (component as never as { onCalendarCardClick: (event: MouseEvent) => void }).onCalendarCardClick(
      {} as MouseEvent
    );

    expect(routerStub.navigateByUrl).toHaveBeenCalledWith('/calendar');
    (component as never as { clearAutoRefreshTimer: () => void }).clearAutoRefreshTimer();
  });

  it('navigates to the workouts detail route when Enter is pressed on the tile', () => {
    const component = TestBed.runInInjectionContext(() => new DataColumnComponent());

    (component as never as { onWorkoutsCardKeydown: (event: KeyboardEvent) => void }).onWorkoutsCardKeydown(
      {
        key: 'Enter',
        preventDefault: vi.fn()
      } as KeyboardEvent
    );

    expect(routerStub.navigateByUrl).toHaveBeenCalledWith('/workouts');
    (component as never as { clearAutoRefreshTimer: () => void }).clearAutoRefreshTimer();
  });
});
