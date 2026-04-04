import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
    it('renders headline', ()=>{
        render(<App title="React" />);
        screen.debug();

        // check if App components render the headline
    });
});

describe('something truthy and false' , () => {
    it('true to be true', () => {
        expect(true).toBe(true);
    });

    it('false to be false', () => {
        expect(false).toBe(false);
    });
});