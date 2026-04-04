import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cart from '../pages/Cart';
import { describe, it, vi, expect, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

const mockSetCart = vi.fn();

let mockCart = [
    {
        _id: 1,
        title: "Test Product",
        price: 100,
        quantity: 1,
    },
];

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

describe("Cart Page", () => {
    beforeEach(() => {
        mockSetCart.mockClear();
    })
    it("displays cart items", () => {
        render(
            <MemoryRouter>
                <Cart />
            </MemoryRouter>
        )
        expect(screen.getByText("Test Product")).toBeInTheDocument();
        expect(screen.getByText("Quantity: 1")).toBeInTheDocument();
    })
    it("allows user to increase quantity", async () => {
        render(
            <MemoryRouter>
                <Cart />
            </MemoryRouter>
        );

        const plusButton = screen.getByText("+");

        await userEvent.click(plusButton);

        expect(mockSetCart).toHaveBeenCalled();
    });

    it("allows user to decrease quantity", async () => {
        render(
            <MemoryRouter>
                <Cart />
            </MemoryRouter>
        );

        const minusButton = screen.getByText("-");

        await userEvent.click(minusButton);

        expect(mockSetCart).toHaveBeenCalled();
    });
})