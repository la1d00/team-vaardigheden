import { Component, OnDestroy, signal } from '@angular/core';

interface Fase {
  tekst: string;
  seconden: number;
}

@Component({
  selector: 'app-ontspanning',
  imports: [],
  templateUrl: './ontspanning.html',
  styleUrl: './ontspanning.css',
})
export class Ontspanning implements OnDestroy {
  private readonly fases: Fase[] = [
    { tekst: 'Adem in', seconden: 4 },
    { tekst: 'Houd vast', seconden: 4 },
    { tekst: 'Adem uit', seconden: 6 },
  ];

  protected readonly actief = signal(false);
  protected readonly tekst = signal('Klaar om te beginnen?');
  protected readonly teller = signal(0);

  private faseIndex = 0;
  private interval: ReturnType<typeof setInterval> | null = null;

  protected readonly oefeningen: string[] = [
    '20-20-20: kijk elke 20 minuten 20 seconden naar iets op 20 voet (6 meter) afstand.',
    'Rol je schouders 10 keer langzaam naar achteren.',
    'Sta op en strek je armen zo hoog mogelijk boven je hoofd.',
    'Draai je nek rustig van links naar rechts, zonder te forceren.',
    'Sluit je ogen en tel 10 rustige ademhalingen.',
    'Loop 5 minuten rond, liefst buiten.',
  ];

  protected start() {
    this.actief.set(true);
    this.faseIndex = 0;
    this.zetFase();
    this.interval = setInterval(() => this.tik(), 1000);
  }

  protected stop() {
    this.stopInterval();
    this.actief.set(false);
    this.tekst.set('Goed gedaan!');
    this.teller.set(0);
  }

  private tik() {
    if (this.teller() > 1) {
      this.teller.update((t) => t - 1);
    } else {
      this.faseIndex = (this.faseIndex + 1) % this.fases.length;
      this.zetFase();
    }
  }

  private zetFase() {
    const fase = this.fases[this.faseIndex];
    this.tekst.set(fase.tekst);
    this.teller.set(fase.seconden);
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