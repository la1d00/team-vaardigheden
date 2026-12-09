import { Component, computed, effect, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Taak {
  id: number;
  tekst: string;
  deadline: string; // formaat YYYY-MM-DD, of '' als er geen deadline is
  uitleg: string;
  toonUitleg: boolean;
  klaar: boolean;
}

@Component({
  selector: 'app-taken',
  imports: [FormsModule, DatePipe],
  templateUrl: './taken.html',
  styleUrl: './taken.css',
})
export class Taken {
  protected readonly taken = signal<Taak[]>(this.laad());

  // Invoerformulier
  protected readonly nieuweTaak = signal('');
  protected readonly nieuweDeadline = signal('');
  protected readonly nieuweUitleg = signal('');

  // Als dit een id bevat, bewerk je een bestaande taak in plaats van een nieuwe toe te voegen
  protected readonly bewerkId = signal<number | null>(null);

  protected readonly sortering = signal<'standaard' | 'dichtbij' | 'verst'>('standaard');

  protected readonly vandaag = this.vandaagTekst();

  protected readonly gesorteerdeTaken = computed(() => {
    const lijst = [...this.taken()];
    const modus = this.sortering();

    if (modus === 'dichtbij') {
      lijst.sort((a, b) => this.vergelijk(a, b));
    } else if (modus === 'verst') {
      lijst.sort((a, b) => this.vergelijk(b, a));
    }
    return lijst;
  });

  protected readonly aantalKlaar = computed(
    () => this.taken().filter((t) => t.klaar).length
  );

  constructor() {
    effect(() => {
      try {
        localStorage.setItem('taken', JSON.stringify(this.taken()));
      } catch {}
    });
  }

  protected opslaan() {
    const tekst = this.nieuweTaak().trim();
    if (!tekst) return;

    const id = this.bewerkId();

    if (id !== null) {
      // Bestaande taak aanpassen, op dezelfde plaats in de lijst
      this.taken.update((lijst) =>
        lijst.map((t) =>
          t.id === id
            ? { ...t, tekst, deadline: this.nieuweDeadline(), uitleg: this.nieuweUitleg() }
            : t
        )
      );
    } else {
      this.taken.update((lijst) => [
        ...lijst,
        {
          id: Date.now(),
          tekst,
          deadline: this.nieuweDeadline(),
          uitleg: this.nieuweUitleg(),
          toonUitleg: false,
          klaar: false,
        },
      ]);
    }
    this.formulierLeegmaken();
  }

  protected taakBewerken(taak: Taak) {
    this.bewerkId.set(taak.id);
    this.nieuweTaak.set(taak.tekst);
    this.nieuweDeadline.set(taak.deadline);
    this.nieuweUitleg.set(taak.uitleg);
  }

  protected annuleerBewerken() {
    this.formulierLeegmaken();
  }

  protected uitlegTonen(id: number) {
    this.taken.update((lijst) =>
      lijst.map((t) => (t.id === id ? { ...t, toonUitleg: !t.toonUitleg } : t))
    );
  }

  protected klaarWisselen(id: number) {
    this.taken.update((lijst) =>
      lijst.map((t) => (t.id === id ? { ...t, klaar: !t.klaar } : t))
    );
  }

  protected taakVerwijderen(id: number) {
    this.taken.update((lijst) => lijst.filter((t) => t.id !== id));
    if (this.bewerkId() === id) this.formulierLeegmaken();
  }

  protected afgewerktWissen() {
    this.taken.update((lijst) => lijst.filter((t) => !t.klaar));
  }

  protected teLaat(taak: Taak): boolean {
    return !taak.klaar && taak.deadline !== '' && taak.deadline < this.vandaag;
  }

  private formulierLeegmaken() {
    this.nieuweTaak.set('');
    this.nieuweDeadline.set('');
    this.nieuweUitleg.set('');
    this.bewerkId.set(null);
  }

  // Taken zonder deadline komen altijd onderaan, bij beide sorteerrichtingen
  private vergelijk(a: Taak, b: Taak): number {
    if (!a.deadline && !b.deadline) return 0;
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return a.deadline < b.deadline ? -1 : a.deadline > b.deadline ? 1 : 0;
  }

  private vandaagTekst(): string {
    const d = new Date();
    const maand = String(d.getMonth() + 1).padStart(2, '0');
    const dag = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${maand}-${dag}`;
  }

  // Leest ook taken van je oude versie in (die hadden nog geen id)
  private laad(): Taak[] {
    try {
      const ruw = JSON.parse(localStorage.getItem('taken') ?? '[]');
      return ruw.map((t: Partial<Taak>, i: number) => ({
        id: t.id ?? Date.now() + i,
        tekst: t.tekst ?? '',
        deadline: t.deadline ?? '',
        uitleg: t.uitleg ?? '',
        toonUitleg: false,
        klaar: t.klaar ?? false,
      }));
    } catch {
      return [];
    }
  }
}