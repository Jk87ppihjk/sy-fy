
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'buyer' | 'seller';
}

export interface Beat {
  id: string;
  title: string;
  artist: string;
  price: number;
  genre: string;
  description: string;
  audioUrl: string;
  imageUrl: string;
  previewAudioUrl: string;
  uploaderId: string;
}

export interface CartItem {
  beat: Beat;
  quantity: number;
}
