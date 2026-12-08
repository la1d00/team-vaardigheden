import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Taak {
  tekst: string;
  deadline: string;
  uitleg: string;
  toonUitleg: boolean;
  klaar: boolean;
}

@Component({
  imports: [FormsModule, DatePipe],
  selector: 'app-taken',
  styleUrl: './taken.css',
  templateUrl: './taken.html',
})

export class Taken {
  taken: Taak[] = [];
  niueuweTaak = "";
  nieuweDeadline = "";
  nieuweUitleg = "";
  sortering = "standaard";

  constructor() {
    let opgeslagen = localStorage.getItem('taken');
    if (opgeslagen) {
      this.taken = JSON.parse(opgeslagen);
    }
  }

  taaktoevoegen() {
    this.taken.push({
      tekst: this.niueuweTaak,
      deadline: this.nieuweDeadline,
      uitleg: this.nieuweUitleg,
      toonUitleg: false,
      klaar: false
    });
    this.niueuweTaak = "";
    this.nieuweDeadline = "";
    this.nieuweUitleg = "";
    localStorage.setItem('taken', JSON.stringify(this.taken));
  }

  taakbewerken(taak: Taak) {
    this.niueuweTaak = taak.tekst;
    this.nieuweDeadline = taak.deadline;
    this.nieuweUitleg = taak.uitleg;
    this.taakverwijderen(taak);
  }

  uitlegtonen(taak: Taak) {
    taak.toonUitleg = !taak.toonUitleg;
  }

  taakverwijderen(taak: Taak) {
    let nieuweTaken: Taak[] = [];

    for (let tk of this.taken) {
      if (tk !== taak) {
        nieuweTaken.push(tk);
      }
    }
    this.taken = nieuweTaken;
    localStorage.setItem('taken', JSON.stringify(this.taken));
  }

  kleurveranderen(taak: Taak) {
    taak.klaar = !taak.klaar;
    localStorage.setItem('taken', JSON.stringify(this.taken));
  }

  gesorteerdeTaken(): Taak[] {
    let lijst = [...this.taken];

    if (this.sortering === 'dichtbij') {
      lijst.sort((a, b) => this.vergelijk(a, b));
    }

    if (this.sortering === 'verst') {
      lijst.sort((a, b) => this.vergelijk(b, a));
    }

    return lijst;
  }

  vergelijk(a: Taak, b: Taak): number {
    if (a.deadline < b.deadline) return -1;
    if (a.deadline > b.deadline) return 1;
    return 0;
  }

  aantalKlaar(): number {
    let teller = 0;

    for (let taak of this.taken) {
      if (taak.klaar) {
        teller++;
      }
    }

    return teller;
  }
}