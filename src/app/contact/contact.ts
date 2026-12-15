import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  protected readonly status = signal<'idle' | 'bezig' | 'ok' | 'fout'>('idle');

  protected readonly form = this.fb.nonNullable.group({
    naam: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    bericht: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected async verstuur() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('bezig');
    const waarden = this.form.getRawValue();

    try {
      const antwoord = await fetch(
        'https://formsubmit.co/ajax/Wouter.Verlinden314@gmail.com',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: waarden.naam,
            email: waarden.email,
            message: waarden.bericht,
            _subject: 'Nieuw bericht via StudieApp',
            _template: 'table',
          }),
        }
      );

      if (!antwoord.ok) throw new Error('Versturen mislukt');
      this.status.set('ok');
      this.form.reset();
    } catch {
      this.status.set('fout');
    }
  }
}