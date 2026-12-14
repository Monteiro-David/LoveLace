import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { appelerApi } from '../../api/client.js';
import { DetailEvenement } from './DetailEvenement.jsx';

// Remplacer le véritable client API par une fonction simulée
vi.mock('../../api/client.js', () => ({
  appelerApi: vi.fn(),
}));

describe('DetailEvenement', () => {
  // Nettoyer l'historique des appels simulés avant chaque test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // TEST 1 : vérifier l'affichage des informations de l'événement
  it('affiche les informations de l’événement renvoyées par l’API', async () => {
    // Simuler la réponse de l'API avec les informations d'un événement
    appelerApi.mockResolvedValue({
      id: 42,
      titre: 'Soirée jeux',
      description: 'Une soirée entre amis',
      date: '2027-01-20T19:30:00.000Z',
      lieu: 'Paris',
      categorie: 'Loisirs',
      groupe_titre: 'Les amis',
      status_final: 'confirmé',
    });

    // Afficher le composant avec un identifiant d'événement dans l'URL
    render(
      <MemoryRouter initialEntries={['/evenements/42']}>
        <Routes>
          <Route path="/evenements/:id" element={<DetailEvenement />} />
        </Routes>
      </MemoryRouter>
    );

    // Vérifier que les informations principales sont affichées
    expect(
      await screen.findByRole('heading', { name: 'Soirée jeux' })
    ).toBeInTheDocument();

    expect(screen.getByText('Une soirée entre amis')).toBeInTheDocument();
    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText('Loisirs')).toBeInTheDocument();
    expect(screen.getByText('Les amis')).toBeInTheDocument();
    expect(screen.getByText('confirmé')).toBeInTheDocument();
  });

  // TEST 2 : vérifier l'affichage d'une erreur si le chargement échoue
  it('affiche un message si le chargement de l’événement échoue', async () => {
    // Simuler un échec de l'API
    appelerApi.mockRejectedValue(new Error('Événement introuvable'));

    render(
      <MemoryRouter initialEntries={['/evenements/42']}>
        <Routes>
          <Route path="/evenements/:id" element={<DetailEvenement />} />
        </Routes>
      </MemoryRouter>
    );

    // Vérifier que le message d'erreur est affiché
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Événement introuvable'
    );

    // Vérifier que le lien de retour est présent
    expect(
      screen.getByRole('link', { name: 'Retour au tableau de bord' })
    ).toBeInTheDocument();
  });
});
