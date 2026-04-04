import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cart from '../pages/Cart';
import { describe, it, vi, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

let mockCart;
let setCartSpy;

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useOutletContext: () => ({
            cart: mockCart,
            setCart: setCartSpy,
        }),
    };
});

function renderCart() {
    return render(
        <MemoryRouter>
            <Cart />
        </MemoryRouter>
    );
}


describe('Cart Page', () => {
    beforeEach(() => {
        mockCart = [
            { _id: 1, title: 'Red Sneakers', price: 49.99, image: 'sneakers.jpg', quantity: 2 },
            { _id: 2, title: 'Blue Jeans',   price: 79.99, image: 'jeans.jpg',    quantity: 1 },
        ];
        setCartSpy = vi.fn((updater) => {
            mockCart = updater(mockCart);
        });
    });

    it('shows an empty cart message when there are no items', () => {
        mockCart = [];
        renderCart();
        expect(screen.getByText(/cart is empty/i)).toBeInTheDocument();
    });

    it('shows a link back to the shop when the cart is empty', () => {
        mockCart = [];
        renderCart();
        expect(screen.getByRole('link', { name: /browse the shop/i })).toBeInTheDocument();
    });

    it('displays all items in the cart', () => {
        renderCart();
        expect(screen.getByText('Red Sneakers')).toBeInTheDocument();
        expect(screen.getByText('Blue Jeans')).toBeInTheDocument();
    });

    it('displays the price of each item', () => {
        renderCart();
        expect(screen.getByText(/49\.99/)).toBeInTheDocument();
        expect(screen.getByText(/79\.99/)).toBeInTheDocument();
    });

    it('displays the quantity of each item', () => {
        renderCart();
        expect(screen.getByText(/quantity.*2/i)).toBeInTheDocument();
        expect(screen.getByText(/quantity.*1/i)).toBeInTheDocument();
    });

    it('shows the correct total price for all cart items', () => {
        // (49.99 * 2) + (79.99 * 1) = 179.97
        renderCart();
        expect(screen.getByText(/179\.97/)).toBeInTheDocument();
    });

    it('shows the correct total when cart has a single item', () => {
        mockCart = [{ _id: 1, title: 'Red Sneakers', price: 49.99, image: 'sneakers.jpg', quantity: 1 }];
        renderCart();
        expect(screen.getByText(/total:.*49\.99/i)).toBeInTheDocument();
    });

    it('calls setCart when + is clicked', async () => {
        renderCart();
        const plusButtons = screen.getAllByRole('button', { name: '+' });
        await userEvent.click(plusButtons[0]);
        expect(setCartSpy).toHaveBeenCalledTimes(1);
    });

    it('calls setCart when - is clicked', async () => {
        renderCart();
        // First item has quantity 2, so - won't remove it
        const minusButtons = screen.getAllByRole('button', { name: '-' });
        await userEvent.click(minusButtons[0]);
        expect(setCartSpy).toHaveBeenCalledTimes(1);
    });

    it('removes an item from the list when its quantity reaches 0', async () => {
        // Start with a single item at quantity 1
        mockCart = [{ _id: 1, title: 'Red Sneakers', price: 49.99, image: 'sneakers.jpg', quantity: 1 }];
        setCartSpy = vi.fn((updater) => { mockCart = updater(mockCart); });

        const { rerender } = renderCart();

        // The remove/decrement button (shows ✕ at qty 1)
        const removeBtn = screen.getByRole('button', { name: '-' });
        await userEvent.click(removeBtn);

        // Rerender with updated mockCart (simulates React state update)
        rerender(<MemoryRouter><Cart /></MemoryRouter>);

        expect(screen.getByText(/cart is empty/i)).toBeInTheDocument();
    });
});
