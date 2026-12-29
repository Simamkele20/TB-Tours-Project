import { Component, computed, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageDataService } from '../../services/page-data.service';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="gallery-hero-wrapper">
      <div class="gallery-hero-content">
        <div class="gallery-hero-text">
          <p class="eyebrow">{{ heroConfig().eyebrow }}</p>
          <h1>
            {{ heroConfig().title }}
            <span>{{ heroConfig().accent }}</span>
          </h1>
          <p class="description">{{ heroConfig().description }}</p>
        </div>
      </div>
    </section>

    <section class="section container gallery-section">
      <div class="gallery-grid">
        <div
          *ngFor="let image of galleryImages()"
          class="gallery-item"
          (click)="openLightbox(image)"
          role="button"
          tabindex="0"
          (keyup.enter)="openLightbox(image)">
          <img
            [src]="image.src"
            [alt]="image.alt"
            loading="lazy"
            class="gallery-image" />
          <div class="gallery-overlay">
            <span class="view-text">View</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div *ngIf="selectedImage()" class="lightbox" (click)="closeLightbox()">
      <div class="lightbox-content" (click)="$event.stopPropagation()">
        <button class="lightbox-close" (click)="closeLightbox()" aria-label="Close">
          <span>&times;</span>
        </button>
        <img [src]="selectedImage()!.src" [alt]="selectedImage()!.alt" class="lightbox-image" />
        <div class="lightbox-nav">
          <button class="lightbox-btn prev" (click)="previousImage()" aria-label="Previous image">
            &#10094;
          </button>
          <button class="lightbox-btn next" (click)="nextImage()" aria-label="Next image">
            &#10095;
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './gallery.component.scss'
})
export class GalleryPageComponent implements OnInit {
  private readonly pageDataService = inject(PageDataService);

  selectedImage = signal<GalleryImage | null>(null);

  private galleryImagesData: GalleryImage[] = [
    { id: 'gallery-1', src: '/images/gallery/gallery-4.jpg', alt: 'Cape Town scenic view' },
    { id: 'gallery-2', src: '/images/gallery/gallery-5.jpg', alt: 'TB Tours vehicle' },
    { id: 'gallery-3', src: '/images/gallery/gallery-6.jpg', alt: 'Winelands tour' },
    { id: 'gallery-4', src: '/images/gallery/gallery-7.jpg', alt: 'Cape Peninsula experience' },
    { id: 'gallery-5', src: '/images/gallery/gallery-8.jpg', alt: 'Professional chauffeur service' },
    { id: 'gallery-6', src: '/images/gallery/gallery-9.jpg', alt: 'Cape Town exploration' },
    { id: 'gallery-7', src: '/images/gallery/gallery-10.jpg', alt: 'Journey experience' },
  ];

  galleryImages = computed(() => this.galleryImagesData);

  readonly heroConfig = computed(() => {
    const config = this.pageDataService.getPageConfig('gallery');
    return config?.hero || {
      eyebrow: 'EXPLORE OUR WORLD',
      title: 'Gallery',
      accent: 'Moments from the Road',
      description: 'Discover the beauty of Cape Town, the Cape Peninsula, and the Cape Winelands through our lens.'
    };
  });

  ngOnInit() {
    // Scroll to top on page load
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      
      window.addEventListener('keydown', (e) => {
        if (!this.selectedImage()) return;
        if (e.key === 'ArrowLeft') this.previousImage();
        if (e.key === 'ArrowRight') this.nextImage();
        if (e.key === 'Escape') this.closeLightbox();
      });
    }
  }

  openLightbox(image: GalleryImage): void {
    this.selectedImage.set(image);
  }

  closeLightbox(): void {
    this.selectedImage.set(null);
  }

  nextImage(): void {
    const currentImage = this.selectedImage();
    if (!currentImage) return;

    const currentIndex = this.galleryImagesData.findIndex(img => img.id === currentImage.id);
    const nextIndex = (currentIndex + 1) % this.galleryImagesData.length;
    this.selectedImage.set(this.galleryImagesData[nextIndex]);
  }

  previousImage(): void {
    const currentImage = this.selectedImage();
    if (!currentImage) return;

    const currentIndex = this.galleryImagesData.findIndex(img => img.id === currentImage.id);
    const prevIndex = (currentIndex - 1 + this.galleryImagesData.length) % this.galleryImagesData.length;
    this.selectedImage.set(this.galleryImagesData[prevIndex]);
  }
}
