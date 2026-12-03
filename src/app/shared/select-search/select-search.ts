import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';


let instanceCounter = 0;

@Component({
  imports: [],
  selector: 'app-select-search',
  styleUrl: './select-search.scss',
  templateUrl: './select-search.html',
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class SelectSearch {
  readonly options = input.required<readonly string[]>();
  readonly value = model('');
  readonly label = input('');
  readonly placeholder = input('Select an option');

  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  readonly #elementRef = inject(ElementRef);
  readonly #uid = `select-search-${++instanceCounter}`;

  protected readonly triggerRef = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  protected readonly searchInputRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  protected readonly listboxId = `${this.#uid}-listbox`;
  protected readonly searchId = `${this.#uid}-search`;

  protected readonly filteredOptions = computed(() => {
    const query = this.query().trim().toLowerCase();
    if (!query) {
      return [...this.options()];
    }
    return this.options().filter((option) => option.toLowerCase().includes(query));
  });

  protected readonly activeOptionId = computed(() => {
    const options = this.filteredOptions();
    if (options.length === 0) {
      return undefined;
    }
    const index = this.clampIndex(this.activeIndex(), options.length);
    return this.optionId(index);
  });

  constructor() {
    // Fokus search box setiap kali dropdown dibuka.
    effect(() => {
      if (this.open()) {
        this.searchInputRef()?.nativeElement.focus();
      }
    });
  }

  protected optionId(index: number): string {
    return `${this.#uid}-option-${index}`;
  }

  protected toggle(): void {
    if (this.open()) {
      this.close();
    } else {
      this.openDropdown();
    }
  }

  protected openDropdown(): void {
    this.query.set('');
    this.activeIndex.set(0);
    this.open.set(true);
  }

  protected close(): void {
    this.open.set(false);
    this.query.set('');
    this.activeIndex.set(0);
  }

  protected select(option: string): void {
    this.value.set(option);
    this.close();
    this.triggerRef().nativeElement.focus();
  }

  protected onSearchInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.activeIndex.set(0);
  }

  protected onSearchKeydown(event: KeyboardEvent): void {
    const options = this.filteredOptions();

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.moveActive(options.length, 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.moveActive(options.length, -1);
        break;
      case 'Enter':
        event.preventDefault();
        if (options.length > 0) {
          this.select(options[this.clampIndex(this.activeIndex(), options.length)]);
        }
        break;
      case 'Escape':
        event.preventDefault();
        this.close();
        this.triggerRef().nativeElement.focus();
        break;
    }
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!this.open()) {
        this.openDropdown();
      }
    }
  }

  protected onOptionMouseMove(index: number): void {
    this.activeIndex.set(index);
  }

  protected onDocumentClick(event: Event): void {
    if (this.open() && !this.#elementRef.nativeElement.contains(event.target)) {
      this.close();
    }
  }

  private moveActive(optionsLength: number, delta: number): void {
    if (optionsLength === 0) {
      this.activeIndex.set(0);
      return;
    }
    const next = this.activeIndex() + delta;
    this.activeIndex.set((next + optionsLength) % optionsLength);
  }

  private clampIndex(index: number, length: number): number {
    return Math.max(0, Math.min(index, length - 1));
  }
}
