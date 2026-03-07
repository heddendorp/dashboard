import { PLATFORM_ID } from '@angular/core';
import { getTestBed, TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FROG_FOOD_POSITION, FrogColumnComponent } from './frog-column';

getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());

describe('FrogColumnComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }]
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows food while feeding and uses the mouth-aligned offset', () => {
    vi.useFakeTimers();

    const component = TestBed.runInInjectionContext(() => new FrogColumnComponent());

    (component as never as { feedToad: () => void }).feedToad();

    expect(component.showFood()).toBe(true);
    expect(component.isAttacking()).toBe(true);
    expect(FROG_FOOD_POSITION.left).toBe('calc(50% - 5.1rem)');
    expect(FROG_FOOD_POSITION.left).not.toBe('-110px');
    expect(FROG_FOOD_POSITION.top).toBe('calc(50% + 0.3rem)');

    (component as never as { ngOnDestroy: () => void }).ngOnDestroy();
  });
});
