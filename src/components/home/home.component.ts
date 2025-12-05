
import { Component, ChangeDetectionStrategy, inject, signal, effect, WritableSignal } from '@angular/core';
import { BeatCardComponent } from '../beat-card/beat-card.component';
import { BeatService } from '../../services/beat.service';
import { Beat } from '../../types';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, BeatCardComponent, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  beatService = inject(BeatService);

  beats: WritableSignal<Beat[]> = signal([]);
  loading = signal(true);
  searchControl = new FormControl('');

  constructor() {
    this.fetchBeats();

    effect(() => {
      this.searchControl.valueChanges
        .pipe(
          debounceTime(300),
          distinctUntilChanged()
        )
        .subscribe(query => {
          this.fetchBeats(query || '');
        });
    });
  }

  async fetchBeats(query: string = ''): Promise<void> {
    this.loading.set(true);
    const fetchedBeats = await this.beatService.getBeats(query);
    this.beats.set(fetchedBeats);
    this.loading.set(false);
  }
}
