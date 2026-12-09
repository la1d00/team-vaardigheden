import { Component, OnDestroy, computed, signal } from '@angular/core';

type Modus = 'werk' | 'pauze';

@Component({
  selector: 'app-pomodoro',
  imports: [],
  templateUrl: './pomodoro.html',
  styleUrl: './pomodoro.css',
})
export class Pomodoro implements OnDestroy {
  private readonly duur: Record<Modus, number> = {
    werk: 25 * 60,
    pauze: 5 * 60,
  };

  protected readonly modus = signal<Modus>('werk');
  protected readonly seconden = signal(this.duur.werk);
  protected readonly bezig = signal(false);
  protected readonly voltooid = signal(0);

  protected readonly tijd = computed(() => {
    const m = Math.floor(this.seconden() / 60).toString().padStart(2, '0');
    const s = (this.seconden() % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  });

  private interval: ReturnType<typeof setInterval> | null = null;

  protected start() {
    if (this.bezig()) return;
    this.bezig.set(true);
    this.interval = setInterval(() => this.tik(), 1000);
  }

  protected pauzeer() {
    this.stopInterval();
    this.bezig.set(false);
  }

  protected reset() {
    this.pauzeer();
    this.seconden.set(this.duur[this.modus()]);
  }

  protected kies(modus: Modus) {
    this.pauzeer();
    this.modus.set(modus);
    this.seconden.set(this.duur[modus]);
  }

  private tik() {
    if (this.seconden() > 1) {
      this.seconden.update((s) => s - 1);
      return;
    }
    // Sessie afgelopen: wissel automatisch tussen werk en pauze
    if (this.modus() === 'werk') this.voltooid.update((v) => v + 1);
    this.kies(this.modus() === 'werk' ? 'pauze' : 'werk');
  }

  private stopInterval() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  ngOnDestroy() {
    this.stopInterval();
  }
}