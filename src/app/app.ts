import { Component, DOCUMENT, inject } from '@angular/core';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-root',
  imports: [TranslocoDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly transloco = inject(TranslocoService);
  private readonly document = inject(DOCUMENT);

  protected toggleLanguage(): void {
    const next = this.transloco.getActiveLang() === 'pt' ? 'en' : 'pt';
    this.transloco.setActiveLang(next);
    this.document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';
  }
}
