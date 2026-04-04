import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Shop from '../pages/Shop';
import { describe, it, vi, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

const mockSetCart = vi.fn();

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useOutletContext: () => ({
            cart: [],
            setCart: mockSetCart,
        }),
    }
})

global.fetch = vi.fn(() =>
    Promise.resolve({
        ok: true,
        json: () =>
            Promise.resolve({
                data: [
                    {
                        _id: 1,
                        title: "Test Product",
                        price: 100,
                        image: "test.jpg",
                    },
                ],
            }),
    })
);

describe("Shop Page", () => {
    beforeEach(() => {
        mockSetCart.mockClear();
    })
    it("displays products for the user", async () => {
        render(
            <MemoryRouter>
                <Shop />
            </MemoryRouter>
        )
        const product = await screen.findByText("Test Product");
        expect(product).toBeInTheDocument();
    })
    it("allows user to add product to cart", async () => {
        render(
            <MemoryRouter>
                <Shop />
            </MemoryRouter>
        )
        const button = await screen.findByText("Add to Cart");
        await userEvent.click(button);
        expect(mockSetCart).toHaveBeenCalled();
    })
    it("allows user to change quantity before adding to cart", async () => {
        render(
            <MemoryRouter>
                <Shop />
            </MemoryRouter>
        );

        const input = await screen.findByRole("spinbutton");

        // initial value
        expect(input).toHaveValue(1);

        // increment
        const plusButton = screen.getByText("+");
        await userEvent.click(plusButton);

        expect(input).toHaveValue(2);

        // decrement
        const minusButton = screen.getByText("-");
        await userEvent.click(minusButton);

        expect(input).toHaveValue(1);
    });
})