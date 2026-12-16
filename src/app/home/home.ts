import { AfterViewInit, Component, HostListener, OnDestroy, computed, inject, signal } from '@angular/core';
import { CONTENT, LINKS, Reel } from '../content';
import { Lang, LanguageService } from '../services/language.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home implements AfterViewInit, OnDestroy {
  private language = inject(LanguageService);

  lang = this.language.lang;
  t = computed(() => CONTENT[this.lang()]);
  links = LINKS;
  year = new Date().getFullYear();

  menuOpen = signal(false);
  scrolled = signal(false);
  copied = signal(false);
  cert = signal<{ url: string; alt: string } | null>(null);

  // Visor de reels a pantalla completa (tipo historia).
  reel = signal<Reel | null>(null);
  reelMuted = signal(false);
  reelProgress = signal(0);

  private observers: IntersectionObserver[] = [];
  private visibleVideos = new Set<HTMLVideoElement>();
  private reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  openReel(r: Reel): void {
    this.visibleVideos.forEach((v) => v.pause());
    this.reelProgress.set(0);
    this.reelMuted.set(false);
    this.reel.set(r);
  }

  closeReel(): void {
    if (!this.reel()) return;
    this.reel.set(null);
    if (!this.reducedMotion) this.visibleVideos.forEach((v) => this.play(v));
  }

  onReelTime(v: HTMLVideoElement): void {
    if (v.duration) this.reelProgress.set((v.currentTime / v.duration) * 100);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuOpen.set(false);
    this.cert.set(null);
    this.closeReel();
  }

  ngAfterViewInit(): void {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      return;
    }
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            reveal.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -60px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

    // Los reels de las tarjetas se reproducen solo mientras están en pantalla.
    const videos = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            this.visibleVideos.add(v);
            if (!this.reducedMotion && !this.reel()) this.play(v);
          } else {
            this.visibleVideos.delete(v);
            v.pause();
          }
        }),
      { threshold: 0.35 },
    );
    // Empieza a descargar cada reel un poco antes de que llegue a la pantalla,
    // para que ya esté listo cuando el visitante lo ve.
    const preload = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const v = e.target as HTMLVideoElement;
          v.preload = 'auto';
          // load() reinicia el video: solo si todavía no empezó a cargarse.
          if (v.readyState === 0 && v.paused) v.load();
          preload.unobserve(v);
        }),
      { rootMargin: '800px 0px' },
    );
    document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
      videos.observe(v);
      preload.observe(v);
    });
    this.observers.push(reveal, videos, preload);
  }

  ngOnDestroy(): void {
    this.observers.forEach((o) => o.disconnect());
  }

  private play(v: HTMLVideoElement): void {
    v.muted = true;
    v.play().catch(() => {});
  }
}
