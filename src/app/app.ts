import { Component, effect, signal } from '@angular/core';
import { Taken } from './taken/taken';
import { Studiestips } from './studiestips/studiestips';
import { Quote } from './quote/quote';
import { Pomodoro } from './pomodoro/pomodoro';
import { Ontspanning } from './ontspanning/ontspanning';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [Taken, Studiestips, Quote, Pomodoro, Ontspanning, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly donker = signal(this.leesThema());

  constructor() {
    effect(() => {
      const thema = this.donker() ? 'dark' : 'light';
      document.documentElement.dataset['theme'] = thema;
      try { localStorage.setItem('thema', thema); } catch {}
    });
  }

  protected wisselThema() {
    this.donker.update((d) => !d);
  }

  private leesThema(): boolean {
    try {
      const opgeslagen = localStorage.getItem('thema');
      if (opgeslagen) return opgeslagen === 'dark';
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}