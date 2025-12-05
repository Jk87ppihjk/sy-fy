import { Component, ChangeDetectionStrategy, input, inject, signal } from '@angular/core';
import { Beat } from '../../types';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-beat-card',
  standalone: true,
  imports: [RouterLink, NgOptimizedImage, CommonModule],
  templateUrl: './beat-card.component.html',
  styleUrl: './beat-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeatCardComponent {
  beat = input.required<Beat>();
  cartService = inject(CartService);

  private audio = new Audio();
  isPlaying = signal(false);

  constructor() {
    this.audio.onended = () => this.isPlaying.set(false);
    this.audio.onpause = () => this.isPlaying.set(false);
  }

  togglePlayPreview(event: Event): void {
    event.stopPropagation(); // Prevent navigating to details page
    if (this.audio.src !== this.beat().previewAudioUrl) {
      this.audio.src = this.beat().previewAudioUrl;
      this.audio.load();
    }

    if (this.isPlaying()) {
      this.audio.pause();
      this.isPlaying.set(false);
    } else {
      this.audio.play();
      this.isPlaying.set(true);
    }
  }

  addToCart(event: Event): void {
    event.stopPropagation(); // Prevent navigating to details page
    this.cartService.addToCart(this.beat());
  }
}