
import { Component, ChangeDetectionStrategy, inject, signal, WritableSignal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, NgOptimizedImage],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartComponent {
  cartService = inject(CartService);

  cartItems = this.cartService.cartItems;
  cartTotal = this.cartService.cartTotal;
  checkoutMessage: WritableSignal<string | null> = signal(null);
  loading = signal(false);

  removeFromCart(beatId: string): void {
    this.cartService.removeFromCart(beatId);
  }

  async checkout(): Promise<void> {
    this.loading.set(true);
    this.checkoutMessage.set(null);
    try {
      const result = await this.cartService.checkout();
      if (result.success) {
        this.checkoutMessage.set(`Checkout successful! Your order ID is: ${result.orderId}.`);
      } else {
        this.checkoutMessage.set('Checkout failed. Your cart might be empty.');
      }
    } catch (error) {
      this.checkoutMessage.set('An error occurred during checkout. Please try again.');
      console.error('Checkout error:', error);
    } finally {
      this.loading.set(false);
    }
  }
}
