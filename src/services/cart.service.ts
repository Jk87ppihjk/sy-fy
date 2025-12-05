
import { Injectable, signal, computed, WritableSignal } from '@angular/core';
import { CartItem, Beat } from '../types';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private _cartItems: WritableSignal<CartItem[]> = signal([]);

  cartItems = computed(() => this._cartItems());
  cartTotal = computed(() =>
    this._cartItems().reduce((total, item) => total + item.beat.price * item.quantity, 0)
  );

  constructor() { }

  addToCart(beat: Beat): void {
    this._cartItems.update(items => {
      const existingItem = items.find(item => item.beat.id === beat.id);
      if (existingItem) {
        return items.map(item =>
          item.beat.id === beat.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...items, { beat, quantity: 1 }];
      }
    });
  }

  removeFromCart(beatId: string): void {
    this._cartItems.update(items =>
      items.filter(item => item.beat.id !== beatId)
    );
  }

  async checkout(): Promise<{ success: boolean; orderId?: string }> {
    // Simulate API call for checkout
    return new Promise(resolve => {
      setTimeout(() => {
        if (this._cartItems().length > 0) {
          const orderId = `ORDER-${Date.now()}`;
          console.log('Simulating checkout for order:', orderId, 'Items:', this._cartItems());
          this._cartItems.set([]); // Clear cart after successful checkout
          resolve({ success: true, orderId });
        } else {
          resolve({ success: false, orderId: undefined });
        }
      }, 1500);
    });
  }
}
