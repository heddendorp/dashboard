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
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }]
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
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

  it('only treats the middle of the jump as airborne for obstacle clearing', () => {
    vi.useFakeTimers();

    const component = TestBed.runInInjectionContext(() => new FrogColumnComponent());
    const state = component as never as {
      startGameMode: () => void;
      jumpToad: () => void;
      isJumpAirborne: () => boolean;
      ngOnDestroy: () => void;
    };

    state.startGameMode();
    state.jumpToad();

    expect(state.isJumpAirborne()).toBe(false);
    vi.advanceTimersByTime(200);
    expect(state.isJumpAirborne()).toBe(true);
    vi.advanceTimersByTime(600);
    expect(state.isJumpAirborne()).toBe(false);

    state.ngOnDestroy();
  });

  it('rewards a well-timed jump and penalizes a late jump at collision time', () => {
    vi.useFakeTimers();

    const component = TestBed.runInInjectionContext(() => new FrogColumnComponent());
    const state = component as never as {
      startGameMode: () => void;
      jumpToad: () => void;
      resolveObstacle: (id: number) => void;
      happiness: () => number;
      isHitHurt: () => boolean;
      ngOnDestroy: () => void;
    };

    state.startGameMode();
    state.jumpToad();
    vi.advanceTimersByTime(450);
    state.resolveObstacle(1);
    expect(state.happiness()).toBe(87);
    expect(state.isHitHurt()).toBe(false);

    state.ngOnDestroy();

    const lateJumpComponent = TestBed.runInInjectionContext(() => new FrogColumnComponent());
    const lateState = lateJumpComponent as never as {
      startGameMode: () => void;
      jumpToad: () => void;
      resolveObstacle: (id: number) => void;
      happiness: () => number;
      isHitHurt: () => boolean;
      ngOnDestroy: () => void;
    };

    lateState.startGameMode();
    lateState.jumpToad();
    vi.advanceTimersByTime(900);
    lateState.resolveObstacle(1);
    expect(lateState.happiness()).toBe(77);
    expect(lateState.isHitHurt()).toBe(true);

    lateState.ngOnDestroy();
  });
});
