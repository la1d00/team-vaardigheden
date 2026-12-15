import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Taak {
  id: number;
  tekst: string;
  deadline: string;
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
  taken: Taak[] = [];
  nieuweTaak = '';
  nieuweDeadline = '';
  nieuweUitleg = '';
  bewerkId = 0;
  sortering = 'standaard';
  vandaag = new Date().toLocaleDateString('sv-SE');

  constructor() {
    const opgeslagen = localStorage.getItem('taken');
    if (opgeslagen) {
      this.taken = JSON.parse(opgeslagen);
    }
  }

  get aantalKlaar(): number {
    let aantal = 0;
    for (const taak of this.taken) {
      if (taak.klaar) {
        aantal = aantal + 1;
      }
    }
    return aantal;
  }

  get gesorteerdeTaken(): Taak[] {
    if (this.sortering === 'standaard') {
      return this.taken;
    }

    const metDeadline: Taak[] = [];
    const zonderDeadline: Taak[] = [];

    for (const taak of this.taken) {
      if (taak.deadline === '') {
        zonderDeadline.push(taak);
      } else {
        metDeadline.push(taak);
      }
    }

    if (this.sortering === 'dichtbij') {
      metDeadline.sort(function (a, b) {
        return a.deadline.localeCompare(b.deadline);
      });
    } else {
      metDeadline.sort(function (a, b) {
        return b.deadline.localeCompare(a.deadline);
      });
    }

    return metDeadline.concat(zonderDeadline);
  }

  opslaan() {
    const tekst = this.nieuweTaak.trim();
    if (tekst === '') {
      return;
    }

    if (this.bewerkId !== 0) {
      for (const taak of this.taken) {
        if (taak.id === this.bewerkId) {
          taak.tekst = tekst;
          taak.deadline = this.nieuweDeadline;
          taak.uitleg = this.nieuweUitleg;
        }
      }
    } else {
      this.taken.push({
        id: Date.now(),
        tekst: tekst,
        deadline: this.nieuweDeadline,
        uitleg: this.nieuweUitleg,
        toonUitleg: false,
        klaar: false,
      });
    }

    this.bewaren();
    this.formulierLeegmaken();
  }

  taakBewerken(taak: Taak) {
    this.bewerkId = taak.id;
    this.nieuweTaak = taak.tekst;
    this.nieuweDeadline = taak.deadline;
    this.nieuweUitleg = taak.uitleg;
  }

  annuleerBewerken() {
    this.formulierLeegmaken();
  }

  uitlegTonen(taak: Taak) {
    taak.toonUitleg = !taak.toonUitleg;
  }

  klaarWisselen(taak: Taak) {
    taak.klaar = !taak.klaar;
    this.bewaren();
  }

  taakVerwijderen(taak: Taak) {
    const plaats = this.taken.indexOf(taak);
    this.taken.splice(plaats, 1);

    if (this.bewerkId === taak.id) {
      this.formulierLeegmaken();
    }
    this.bewaren();
  }

  afgewerktWissen() {
    const overige: Taak[] = [];
    for (const taak of this.taken) {
      if (!taak.klaar) {
        overige.push(taak);
      }
    }
    this.taken = overige;
    this.bewaren();
  }

  teLaat(taak: Taak): boolean {
    if (taak.klaar) {
      return false;
    }
    if (taak.deadline === '') {
      return false;
    }
    return taak.deadline < this.vandaag;
  }

  formulierLeegmaken() {
    this.nieuweTaak = '';
    this.nieuweDeadline = '';
    this.nieuweUitleg = '';
    this.bewerkId = 0;
  }

  bewaren() {
    localStorage.setItem('taken', JSON.stringify(this.taken));
  }
}