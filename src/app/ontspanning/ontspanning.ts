import { Component, OnDestroy, computed, signal } from '@angular/core';

type FaseType = 'in' | 'vast' | 'uit';

interface Fase {
  tekst: string;
  type: FaseType;
  seconden: number;
}

interface Ademhaling {
  naam: string;
  uitleg: string;
  fases: Fase[];
}

interface Oefening {
  titel: string;
  duur: string;
  uitleg: string;
}

@Component({
  selector: 'app-ontspanning',
  imports: [],
  templateUrl: './ontspanning.html',
  styleUrl: './ontspanning.css',
})
export class Ontspanning implements OnDestroy {
  protected readonly ademhalingen: Ademhaling[] = [
    {
      naam: 'Rustig (4-4-6)',
      uitleg:
        'Adem 4 seconden in, houd 4 seconden vast en adem 6 seconden uit. Een langere uitademing zorgt ervoor dat je lichaam zich ontspant. Handig voor je begint te studeren.',
      fases: [
        { tekst: 'Adem in', type: 'in', seconden: 4 },
        { tekst: 'Houd vast', type: 'vast', seconden: 4 },
        { tekst: 'Adem uit', type: 'uit', seconden: 6 },
      ],
    },
    {
      naam: 'Box (4-4-4-4)',
      uitleg:
        'Vier gelijke stappen: in, vasthouden, uit en leeg blijven, telkens 4 seconden. Deze techniek wordt vaak gebruikt om stress voor een examen te verminderen.',
      fases: [
        { tekst: 'Adem in', type: 'in', seconden: 4 },
        { tekst: 'Houd vast', type: 'vast', seconden: 4 },
        { tekst: 'Adem uit', type: 'uit', seconden: 4 },
        { tekst: 'Blijf leeg', type: 'vast', seconden: 4 },
      ],
    },
    {
      naam: 'Slaap (4-7-8)',
      uitleg:
        'Adem 4 seconden in, houd 7 seconden vast en adem 8 seconden uit. Dit is een diepe, kalmerende ademhaling die vooral helpt als je moeilijk in slaap komt.',
      fases: [
        { tekst: 'Adem in', type: 'in', seconden: 4 },
        { tekst: 'Houd vast', type: 'vast', seconden: 7 },
        { tekst: 'Adem uit', type: 'uit', seconden: 8 },
      ],
    },
  ];

  protected readonly oefeningen: Oefening[] = [
    {
      titel: '20-20-20 voor je ogen',
      duur: '20 seconden',
      uitleg:
        'Kijk elke 20 minuten gedurende 20 seconden naar iets dat minstens 6 meter (20 voet) ver weg is, bijvoorbeeld door het raam. Zo krijgen je ogen rust van het scherm of de cursus.',
    },
    {
      titel: 'Schouders rollen',
      duur: '1 minuut',
      uitleg:
        'Laat je armen hangen en rol je schouders 10 keer langzaam naar achteren en daarna 10 keer naar voren. Dit ontspant de spanning in je nek en schouders van urenlang zitten.',
    },
    {
      titel: 'Nekstretch',
      duur: '1 minuut',
      uitleg:
        'Laat je rechteroor rustig richting je rechterschouder zakken en houd dit 15 seconden vast. Doe hetzelfde links. Forceer niet, je moet alleen een lichte rek voelen.',
    },
    {
      titel: 'Strekken en rekken',
      duur: '2 minuten',
      uitleg:
        'Sta op, strek beide armen zo hoog mogelijk boven je hoofd en kijk omhoog. Buig daarna langzaam voorover en laat je armen hangen. Dit brengt je bloedsomloop weer op gang.',
    },
    {
      titel: 'Spieren aanspannen en loslaten',
      duur: '5 minuten',
      uitleg:
        'Span een spiergroep (bv. je vuisten) 5 seconden stevig aan en laat dan plots los. Ga zo langs je armen, schouders, gezicht, buik en benen. Je merkt hoeveel spanning je vasthield.',
    },
    {
      titel: '5-4-3-2-1 oefening',
      duur: '3 minuten',
      uitleg:
        'Benoem 5 dingen die je ziet, 4 die je kunt aanraken, 3 die je hoort, 2 die je ruikt en 1 die je proeft. Dit haalt je uit piekergedachten en brengt je terug naar het moment.',
    },
    {
      titel: 'Even wandelen',
      duur: '5 tot 10 minuten',
      uitleg:
        'Stap naar buiten of loop door het huis zonder je gsm. Beweging en frisse lucht maken je hoofd leeg, waardoor je daarna beter kunt focussen.',
    },
  ];

  protected readonly keuze = signal(0);
  protected readonly gekozen = computed(() => this.ademhalingen[this.keuze()]);

  protected readonly actief = signal(false);
  protected readonly tekst = signal('Klaar om te beginnen?');
  protected readonly teller = signal(0);

  // Voor de groeiende cirkel
  protected readonly schaal = signal(1);
  protected readonly overgang = signal(0);

  private faseIndex = 0;
  private interval: ReturnType<typeof setInterval> | null = null;

  protected kies(index: number) {
    if (this.actief()) return;
    this.keuze.set(index);
  }

  protected start() {
    if (this.actief()) return;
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
    this.overgang.set(0.5);
    this.schaal.set(1);
  }

  private tik() {
    if (this.teller() > 1) {
      this.teller.update((t) => t - 1);
    } else {
      this.faseIndex = (this.faseIndex + 1) % this.gekozen().fases.length;
      this.zetFase();
    }
  }

  private zetFase() {
    const fase = this.gekozen().fases[this.faseIndex];
    this.tekst.set(fase.tekst);
    this.teller.set(fase.seconden);
    this.overgang.set(fase.type === 'vast' ? 0 : fase.seconden);
    if (fase.type === 'in') this.schaal.set(1.5);
    if (fase.type === 'uit') this.schaal.set(1);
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