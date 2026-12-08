import { screen } from '@testing-library/react';
import { App } from './components/App';
import { renderWithProviders } from './utils/test-utils';

test('App prompts for admin key when none is stored', () => {
    localStorage.clear();
    renderWithProviders(<App />);

    expect(
        screen.getByText(/carrier detected \/\/ waiting for authorization/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/access key/i)).toBeInTheDocument();
});

test('App shows board header after admin key is set', async () => {
    localStorage.clear();
    const { user } = renderWithProviders(<App />);

    await user.type(screen.getByLabelText(/access key/i), 'test-admin-key');
    await user.click(screen.getByRole('button', { name: /connect/i }));

    expect(screen.getByText(/updamon \/\/ node 01/i)).toBeInTheDocument();
    expect(
        screen.getByRole('button', { name: /logoff/i }),
    ).toBeInTheDocument();
    expect(
        screen.getByRole('link', { name: /computers/i }),
    ).toBeInTheDocument();
});
