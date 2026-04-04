import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, vi, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import router from '../router';
import { RouterProvider } from 'react-router-dom';

// mock fetch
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

describe("App Integration", () => {

  it("allows user to add item to cart and see it in navbar and cart page", async () => {
    render(<RouterProvider router={router} />);

    // browse to shop page
    const shopLink = screen.getByRole("link", { name: /shop/i });
    await userEvent.click(shopLink);

    // wait for product to appear
    const addButton = await screen.findByText("Add to Cart");

    // click add to cart
    await userEvent.click(addButton);

    // navbar should update
    expect(screen.getByText(/Cart \(1\)/)).toBeInTheDocument();

    // go to cart page
    const cartLink = screen.getByRole("link", { name: /cart/i })
    await userEvent.click(cartLink);

    // item should appear in cart
    expect(await screen.findByText("Test Product")).toBeInTheDocument();
  });

});