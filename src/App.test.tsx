import { screen } from '@testing-library/react';
import { App } from './components/App';
import { renderWithProviders } from './utils/test-utils';

test('App prompts for admin key when none is stored', () => {
    localStorage.clear();
    renderWithProviders(<App />);

    expect(
        screen.getByText(/enter the admin key to view computers and sitreps/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/admin key/i)).toBeInTheDocument();
});

test('App shows computers header after admin key is set', async () => {
    localStorage.clear();
    const { user } = renderWithProviders(<App />);

    await user.type(screen.getByLabelText(/admin key/i), 'test-admin-key');
    await user.click(screen.getByRole('button', { name: /continue/i }));

    expect(screen.getByRole('button', { name: /clear admin key/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /computers/i })).toBeInTheDocument();
});
