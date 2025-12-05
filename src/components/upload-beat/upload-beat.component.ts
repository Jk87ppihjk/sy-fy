
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { BeatService } from '../../services/beat.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload-beat',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './upload-beat.component.html',
  styleUrl: './upload-beat.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadBeatComponent {
  authService = inject(AuthService);
  beatService = inject(BeatService);
  router = inject(Router);
  // Fix: Explicitly type FormBuilder to resolve 'unknown' inference issue
  fb: FormBuilder = inject(FormBuilder);

  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  loading = signal(false);

  audioFile: File | null = null;
  imageFile: File | null = null;

  uploadForm = this.fb.group({
    title: ['', Validators.required],
    artist: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01)]],
    genre: ['', Validators.required],
    description: ['', Validators.required]
  });

  onAudioFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type === 'audio/mpeg' || file.type === 'audio/wav') {
        this.audioFile = file;
        this.errorMessage.set(null);
      } else {
        this.audioFile = null;
        this.errorMessage.set('Please upload a valid MP3 or WAV audio file.');
      }
    }
  }

  onImageFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type.startsWith('image/')) {
        this.imageFile = file;
        this.errorMessage.set(null);
      } else {
        this.imageFile = null;
        this.errorMessage.set('Please upload a valid image file.');
      }
    }
  }

  async onSubmit(): Promise<void> {
    if (this.uploadForm.invalid || !this.audioFile || !this.imageFile) {
      this.errorMessage.set('Please fill all fields and upload both audio and image files.');
      return;
    }

    const currentUser = this.authService.currentUser();
    if (!currentUser || currentUser.role !== 'seller') {
      this.errorMessage.set('You must be logged in as a seller to upload beats.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const { title, artist, price, genre, description } = this.uploadForm.getRawValue();

    try {
      if (title && artist && price && genre && description && this.audioFile && this.imageFile) {
        await this.beatService.uploadBeat(
          title,
          artist,
          price,
          genre,
          description,
          this.audioFile,
          this.imageFile,
          currentUser.id
        );
        this.successMessage.set('Beat uploaded successfully!');
        this.uploadForm.reset();
        this.audioFile = null;
        this.imageFile = null;
        // Optionally navigate away or clear file inputs
        const audioInput = document.getElementById('audioFile') as HTMLInputElement;
        const imageInput = document.getElementById('imageFile') as HTMLInputElement;
        if (audioInput) audioInput.value = '';
        if (imageInput) imageInput.value = '';
      }
    } catch (error) {
      this.errorMessage.set('Failed to upload beat. Please try again.');
      console.error('Upload beat error:', error);
    } finally {
      this.loading.set(false);
    }
  }
}