import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeTone =
  | 'gray'
  | 'red'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'pink';

@Component({
  selector: 'app-badge',
  template: `<span [class]="badgeClass()"><ng-content /></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BadgeComponent {
  tone = input<BadgeTone>('gray');

  protected readonly badgeClass = computed(() => {
    const baseClass =
      'inline-flex items-center rounded-[8px] border px-2 py-0.5 text-[0.75rem] font-medium';
    const toneClass: Record<BadgeTone, string> = {
      gray: 'border-stone-300 bg-stone-100 text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200',
      red: 'border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200',
      yellow: 'border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200',
      green: 'border-lime-200 bg-lime-100 text-lime-800 dark:border-lime-800 dark:bg-lime-950 dark:text-lime-200',
      blue: 'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
      indigo: 'border-neutral-300 bg-neutral-100 text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200',
      purple: 'border-fuchsia-200 bg-fuchsia-100 text-fuchsia-800 dark:border-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200',
      pink: 'border-pink-200 bg-pink-100 text-pink-800 dark:border-pink-800 dark:bg-pink-950 dark:text-pink-200'
    };

    return `${baseClass} ${toneClass[this.tone()]}`;
  });
}
