import { Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-quote',
  imports: [],
  templateUrl: './quote.html',
  styleUrl: './quote.css',
})
export class Quote implements OnDestroy {
  private readonly quotes: string[] = [
    'Kleine stappen leiden ook naar het einde van de berg.',
    'Je hoeft niet perfect te zijn, je moet gewoon beginnen.',
    'Elke studiesessie brengt je dichter bij je doel.',
    'Een slechte dag is geen slecht semester.',
    'Vandaag oefenen is morgen gemakkelijker.',
    'Discipline is kiezen voor wat je wil boven wat je nu voelt.',
    'Fouten maken hoort bij leren, dus wees er niet bang voor.',
    'Rust nemen is geen tijd verliezen, het is energie tanken.',
    'Jij hebt al heel wat moeilijke dagen overleefd, ook deze lukt.',
    'Vooruitgang is vooruitgang, hoe klein ook.',
    'Wie vandaag volhoudt, bedankt zichzelf later.',
    'Je bent verder dan je denkt.',
    'Focus op het volgende kleine ding, niet op alles tegelijk.',
    'Geloof in je voorbereiding en vertrouw op wat je geleerd hebt.',
    'Het begin is het moeilijkste, daarna komt het ritme vanzelf.',
  ];

  protected readonly quote = signal(this.willekeurig());

  // Elke 15 seconden een nieuwe quote
  private readonly interval = setInterval(
    () => this.quote.set(this.willekeurig(this.quote())),
    15000
  );

  private willekeurig(huidige?: string): string {
    let nieuwe: string;
    do {
      nieuwe = this.quotes[Math.floor(Math.random() * this.quotes.length)];
    } while (nieuwe === huidige);
    return nieuwe;
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }
}