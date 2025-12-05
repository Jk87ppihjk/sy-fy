
import { Injectable, signal, WritableSignal, computed } from '@angular/core';
import { Beat } from '../types';

@Injectable({
  providedIn: 'root'
})
export class BeatService {
  private _beats: WritableSignal<Beat[]> = signal([
    {
      id: 'beat-1',
      title: 'Groovy Funk',
      artist: 'Funky Tunes',
      price: 29.99,
      genre: 'Funk',
      description: 'A super groovy funk beat with a strong bassline and catchy horns.',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder
      imageUrl: 'https://picsum.photos/400/300?random=1',
      previewAudioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder, could be shorter
      uploaderId: 'user_mock_seller'
    },
    {
      id: 'beat-2',
      title: 'Chill Lo-Fi Vibes',
      artist: 'Relax Beats',
      price: 19.99,
      genre: 'Lo-Fi',
      description: 'Perfect background music for studying or relaxing. Lo-fi hip-hop aesthetics.',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', // Placeholder
      imageUrl: 'https://picsum.photos/400/300?random=2',
      previewAudioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      uploaderId: 'user_mock_seller'
    },
    {
      id: 'beat-3',
      title: 'Epic Trap Anthem',
      artist: 'BeatMaster Flex',
      price: 39.99,
      genre: 'Trap',
      description: 'Hard-hitting 808s and aggressive synths for your next banger.',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', // Placeholder
      imageUrl: 'https://picsum.photos/400/300?random=3',
      previewAudioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      uploaderId: 'user_mock_seller'
    },
    {
      id: 'beat-4',
      title: 'Smooth R&B Groove',
      artist: 'Velvet Sounds',
      price: 24.99,
      genre: 'R&B',
      description: 'A soulful and smooth R&B beat, perfect for vocalists.',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', // Placeholder
      imageUrl: 'https://picsum.photos/400/300?random=4',
      previewAudioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      uploaderId: 'user_mock_seller'
    },
    {
      id: 'beat-5',
      title: 'Upbeat Pop Banger',
      artist: 'ChartTopper Prods',
      price: 34.99,
      genre: 'Pop',
      description: 'Catchy melodies and high energy for a modern pop hit.',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', // Placeholder
      imageUrl: 'https://picsum.photos/400/300?random=5',
      previewAudioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
      uploaderId: 'user_mock_seller'
    }
  ]);

  allBeats = computed(() => this._beats());

  constructor() { }

  async getBeats(query: string = ''): Promise<Beat[]> {
    // Simulate API call with a delay
    return new Promise(resolve => {
      setTimeout(() => {
        const filteredBeats = this._beats().filter(beat =>
          beat.title.toLowerCase().includes(query.toLowerCase()) ||
          beat.artist.toLowerCase().includes(query.toLowerCase()) ||
          beat.genre.toLowerCase().includes(query.toLowerCase())
        );
        resolve(filteredBeats);
      }, 300);
    });
  }

  async getBeatById(id: string): Promise<Beat | undefined> {
    // Simulate API call with a delay
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(this._beats().find(beat => beat.id === id));
      }, 300);
    });
  }

  async uploadBeat(
    title: string,
    artist: string,
    price: number,
    genre: string,
    description: string,
    audioFile: File, // Placeholder for actual file upload
    imageFile: File, // Placeholder for actual file upload
    uploaderId: string
  ): Promise<Beat> {
    // Simulate Cloudinary upload and backend DB save
    return new Promise(resolve => {
      setTimeout(() => {
        const newBeat: Beat = {
          id: `beat-${Date.now()}`,
          title,
          artist,
          price,
          genre,
          description,
          // In a real app, these would be Cloudinary URLs
          audioUrl: URL.createObjectURL(audioFile),
          imageUrl: URL.createObjectURL(imageFile),
          previewAudioUrl: URL.createObjectURL(audioFile), // For MVP, full audio is preview
          uploaderId
        };
        this._beats.update(beats => [...beats, newBeat]);
        resolve(newBeat);
      }, 1000);
    });
  }
}
