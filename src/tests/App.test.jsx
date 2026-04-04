import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, vi, expect } from 'vitest';
import { RouterProvider } from 'react-router-dom';
import router from '../router';

// Mock fetch with two products
global.fetch = vi.fn(() =>
    Promise.resolve({
        ok: true,
        json: () =>
            Promise.resolve({
                data: [
                    { _id: 1, title: 'Red Sneakers', price: 49.99, image: 'sneakers.jpg' },
                    { _id: 2, title: 'Blue Jeans', price: 79.99, image: 'jeans.jpg' },
                ],
            }),
    })
);

function renderApp() {
    return render(<RouterProvider router={router} />);
}

describe('App Integration', () => {

    it('renders the Home page by default', () => {
        renderApp();
        // Navbar is always visible
        expect(screen.getByRole('navigation')).toBeInTheDocument();
    });

    it('navigates to the Shop page when the Shop link is clicked', async () => {
        renderApp();
        const nav = screen.getByRole('navigation');
        const shopLink = within(nav).getByRole('link', { name: /shop/i });
        await userEvent.click(shopLink);
        expect(await screen.findByText('Red Sneakers')).toBeInTheDocument();
    });

    it('navigates to the Cart page when the Cart link is clicked', async () => {
        renderApp();
        await userEvent.click(screen.getByRole('link', { name: /cart/i }));
        expect(await screen.findByText(/cart is empty/i)).toBeInTheDocument();
    });

    it('shows cart count 0 in navbar before anything is added', () => {
        renderApp();
        expect(screen.getByText(/cart \(0\)/i)).toBeInTheDocument();
    });

    it('updates the cart count in the navbar after adding a product', async () => {
        renderApp();
        const nav = screen.getByRole('navigation');
        const shopLink = within(nav).getByRole('link', { name: /shop/i });

        await userEvent.click(shopLink);
        const addButtons = await screen.findAllByRole('button', { name: /add to cart/i });
        await userEvent.click(addButtons[0]);
        expect(screen.getByText(/cart \(1\)/i)).toBeInTheDocument();
    });

    it('shows added item on the Cart page after adding from Shop', async () => {
        renderApp();

        // Go to shop
        await userEvent.click(screen.getByRole('link', { name: /shop/i }));
        await screen.findByText('Red Sneakers'); // wait for load

        // Add first product
        const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
        await userEvent.click(addButtons[0]);

        // Navigate to cart
        await userEvent.click(screen.getByRole('link', { name: /cart/i }));
        expect(await screen.findByText('Red Sneakers')).toBeInTheDocument();
    });

    it('accumulates quantities when the same product is added multiple times', async () => {
        renderApp();
        const nav = screen.getByRole('navigation');
        const shopLink = within(nav).getByRole('link', { name: /shop/i });
        await userEvent.click(shopLink);
        await screen.findByText('Red Sneakers');

        const addButtons = screen.getAllByRole('button', { name: /add to cart/i });

        // Add first product twice
        await userEvent.click(addButtons[0]);
        await userEvent.click(addButtons[0]);

        // Cart count should be 2, not 1
        expect(screen.getByText(/cart \(2\)/i)).toBeInTheDocument();
    });

    it('correctly totals the cart when multiple different products are added', async () => {
        renderApp();
        await userEvent.click(screen.getByRole('link', { name: /shop/i }));
        await screen.findByText('Red Sneakers');

        const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
        await userEvent.click(addButtons[0]); // Red Sneakers $49.99
        await userEvent.click(addButtons[1]); // Blue Jeans   $79.99

        await userEvent.click(screen.getByRole('link', { name: /cart/i }));

        // Total: $49.99 + $79.99 = $129.98
        expect(await screen.findByText(/129\.98/)).toBeInTheDocument();
    });
});
