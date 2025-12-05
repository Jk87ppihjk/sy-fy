
import { Component, ChangeDetectionStrategy, inject, signal, WritableSignal, OnInit, OnDestroy } from '@angular/core';
import { Beat } from '../../types';
import { ActivatedRoute, Router } from '@angular/router';
import { BeatService } from '../../services/beat.service';
import { CartService } from '../../services/cart.service';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-beat-details',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './beat-details.component.html',
  styleUrl: './beat-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeatDetailsComponent implements OnInit, OnDestroy {
  route = inject(ActivatedRoute);
  router = inject(Router);
  beatService = inject(BeatService);
  cartService = inject(CartService);

  beat: WritableSignal<Beat | null> = signal(null);
  loading = signal(true);
  errorMessage = signal<string | null>(null);

  private audio = new Audio();
  isPlaying = signal(false);
  private routeSubscription: Subscription | undefined;

  constructor() {
    this.audio.onended = () => this.isPlaying.set(false);
    this.audio.onpause = () => this.isPlaying.set(false);
  }

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const beatId = params.get('id');
      if (beatId) {
        this.fetchBeatDetails(beatId);
      } else {
        this.errorMessage.set('Beat ID not found.');
        this.loading.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.audio.pause();
    this.audio.src = '';
    this.routeSubscription?.unsubscribe();
  }

  async fetchBeatDetails(beatId: string): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set(null);
    try {
      const fetchedBeat = await this.beatService.getBeatById(beatId);
      this.beat.set(fetchedBeat || null);
      if (!fetchedBeat) {
        this.errorMessage.set('Beat not found.');
      }
    } catch (error) {
      this.errorMessage.set('Failed to load beat details.');
      console.error('Error fetching beat details:', error);
    } finally {
      this.loading.set(false);
    }
  }

  togglePlay(): void {
    const currentBeat = this.beat();
    if (!currentBeat || !currentBeat.audioUrl) {
      this.errorMessage.set('No audio available for this beat.');
      return;
    }

    if (this.audio.src !== currentBeat.audioUrl) {
      this.audio.src = currentBeat.audioUrl;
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

  addToCart(): void {
    const currentBeat = this.beat();
    if (currentBeat) {
      this.cartService.addToCart(currentBeat);
      this.router.navigate(['/cart']); // Optionally redirect to cart
    }
  }
}
