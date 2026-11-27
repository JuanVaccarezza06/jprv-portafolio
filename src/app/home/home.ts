import { AfterViewInit, Component, HostListener, computed, inject, signal } from '@angular/core';
import { CONTENT, LINKS } from '../content';
import { Lang, LanguageService } from '../services/language.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home implements AfterViewInit {
  private language = inject(LanguageService);

  lang = this.language.lang;
  t = computed(() => CONTENT[this.lang()]);
  links = LINKS;
  year = new Date().getFullYear();

  menuOpen = signal(false);
  scrolled = signal(false);
  copied = signal(false);

  setLang(lang: Lang): void {
    this.language.setLang(lang);
  }

  go(id: string): void {
    this.menuOpen.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.links.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      window.location.href = `mailto:${this.links.email}`;
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuOpen.set(false);
  }

  ngAfterViewInit(): void {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -60px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }
}
