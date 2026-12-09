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

  protected readonly verzonden = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    naam: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    bericht: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected verstuur() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: hier komt later het echt versturen (zie opmerking onder de code)
    console.log('Contactformulier:', this.form.getRawValue());
    this.verzonden.set(true);
    this.form.reset();
  }
}