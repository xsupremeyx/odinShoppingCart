import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Shop from '../pages/Shop';
import { describe, it, vi, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';


const mockSetCart = vi.fn();
let mockCart = [];

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useOutletContext: () => ({
            cart: mockCart,
            setCart: mockSetCart,
        }),
    };
});

// Two products so tests can verify multi-product behaviour
global.fetch = vi.fn(() =>
    Promise.resolve({
        ok: true,
        json: () =>
            Promise.resolve({
                data: [
                    { _id: 1, title: 'Red Sneakers', price: 49.99, image: 'sneakers.jpg' },
                    { _id: 2, title: 'Blue Jeans',   price: 79.99, image: 'jeans.jpg'    },
                ],
            }),
    })
);

function renderShop() {
    return render(
        <MemoryRouter>
            <Shop />
        </MemoryRouter>
    );
}


describe('Shop Page', () => {
    beforeEach(() => {
        mockSetCart.mockClear();
        mockCart = [];
    });

    it('shows a loading indicator while products are being fetched', () => {
        renderShop();
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('displays all fetched products after loading', async () => {
        renderShop();
        expect(await screen.findByText('Red Sneakers')).toBeInTheDocument();
        expect(screen.getByText('Blue Jeans')).toBeInTheDocument();
    });

    it('displays the price of each product', async () => {
        renderShop();
        expect(await screen.findByText('$49.99')).toBeInTheDocument();
        expect(screen.getByText('$79.99')).toBeInTheDocument();
    });

    it('shows an error message when the fetch fails', async () => {
        global.fetch.mockImplementationOnce(() =>
            Promise.resolve({ ok: false, status: 500 })
        );
        renderShop();
        expect(await screen.findByText(/error/i)).toBeInTheDocument();
    });

    it('defaults quantity to 1 for every product', async () => {
        renderShop();
        const inputs = await screen.findAllByRole('spinbutton');
        inputs.forEach((input) => expect(input).toHaveValue(1));
    });

    it('lets the user increment quantity with the + button', async () => {
        renderShop();
        const card = (await screen.findAllByRole('spinbutton'))[0].closest('div');
        const plusButton = within(card).getByRole('button', { name: '+' });
        const input = within(card).getByRole('spinbutton');

        await userEvent.click(plusButton);
        expect(input).toHaveValue(2);
    });

    it('lets the user decrement quantity with the - button (minimum stays at 1)', async () => {
        renderShop();
        const card = (await screen.findAllByRole('spinbutton'))[0].closest('div');
        const minusButton = within(card).getByRole('button', { name: '-' });
        const input = within(card).getByRole('spinbutton');

        await userEvent.click(minusButton);
        expect(input).toHaveValue(1);

        const plusButton = within(card).getByRole('button', { name: '+' });
        await userEvent.click(plusButton);
        await userEvent.click(minusButton);
        expect(input).toHaveValue(1);
    });

    it('lets the user type a quantity directly into the input', async () => {
        renderShop();
        const input = (await screen.findAllByRole('spinbutton'))[0];
        await userEvent.clear(input);
        await userEvent.type(input, '5');
        expect(input).toHaveValue(5);
    });


    it('calls setCart when the user clicks Add to Cart', async () => {
        renderShop();
        const buttons = await screen.findAllByRole('button', { name: /add to cart/i });
        await userEvent.click(buttons[0]);
        expect(mockSetCart).toHaveBeenCalledTimes(1);
    });

    it('resets quantity back to 1 after adding to cart', async () => {
        renderShop();
        const card = (await screen.findAllByRole('spinbutton'))[0].closest('div');
        const plus = within(card).getByRole('button', { name: '+' });
        const input = within(card).getByRole('spinbutton');
        const addBtn = (await screen.findAllByRole('button', { name: /add to cart/i }))[0];

        await userEvent.click(plus);
        await userEvent.click(plus);
        await userEvent.click(addBtn);

        expect(input).toHaveValue(1);
    });

    it('keeps quantity counters of different products independent', async () => {
        renderShop();
        const inputs = await screen.findAllByRole('spinbutton');
        const [firstCard, secondCard] = inputs.map((i) => i.closest('div'));

        const firstPlus = within(firstCard).getByRole('button', { name: '+' });
        await userEvent.click(firstPlus);
        await userEvent.click(firstPlus);

        expect(inputs[0]).toHaveValue(3);
        expect(inputs[1]).toHaveValue(1);
    });
});
