import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route, useParams } from 'react-router-dom';
import { appelerApi } from '../../api/client.js';
import { CreationEvenement } from './CreationEvenement.jsx';

// Remplacer le véritable client API par une fonction simulée
vi.mock('../../api/client.js', () => ({
  appelerApi: vi.fn(),
}));

// Composant temporaire pour vérifier l'identifiant après redirection
function PageDetailTest() {
  const { id } = useParams();

  return <p>Événement créé : {id}</p>;
}

describe('CreationEvenement', () => {
  // Nettoyer l'historique des appels simulés avant chaque test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // TEST 1 : vérifier l'affichage des groupes renvoyés par l'API
  it('affiche les groupes renvoyés par l’API', async () => {
    appelerApi.mockResolvedValue({
      data: [
        { id: 1, titre: 'Les amis' },
        { id: 2, titre: 'La famille' },
      ],
    });

    render(
      <MemoryRouter>
        <CreationEvenement />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('option', { name: 'Les amis' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('option', { name: 'La famille' })
    ).toBeInTheDocument();
  });

  // TEST 2 : vérifier l'affichage d'une erreur si le chargement échoue
  it('affiche un message si le chargement des groupes échoue', async () => {
    appelerApi.mockRejectedValue(new Error('Serveur indisponible'));

    render(
      <MemoryRouter>
        <CreationEvenement />
      </MemoryRouter>
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Serveur indisponible'
    );
  });

  // TEST 3 : vérifier la redirection après la création d'un événement
  it('redirige vers la page de détail après création', async () => {
    const utilisateur = userEvent.setup();

    // Premier appel : récupérer les groupes
    // Deuxième appel : créer l'événement
    appelerApi
      .mockResolvedValueOnce({
        data: [{ id: 1, titre: 'Les amis' }],
      })
      .mockResolvedValueOnce({ id: 42 });

    render(
      <MemoryRouter initialEntries={['/evenements/nouveau']}>
        <Routes>
          <Route path="/evenements/nouveau" element={<CreationEvenement />} />
          <Route path="/evenements/:id" element={<PageDetailTest />} />
        </Routes>
      </MemoryRouter>
    );

    // Attendre le chargement du groupe
    await screen.findByRole('option', { name: 'Les amis' });

    // Remplir les champs obligatoires
    await utilisateur.type(
      screen.getByRole('textbox', { name: 'Titre' }),
      'Soirée jeux'
    );

    await utilisateur.type(
      screen.getByRole('textbox', { name: 'Description' }),
      'Une soirée entre amis'
    );

    // Modifier le champ date avec fireEvent.change
    fireEvent.change(screen.getByLabelText('Date et heure'), {
      target: { value: '2027-01-20T19:30' },
    });

    await utilisateur.type(
      screen.getByRole('textbox', { name: 'Lieu' }),
      'Paris'
    );

    await utilisateur.type(
      screen.getByRole('textbox', { name: 'Catégorie' }),
      'Loisirs'
    );

    // Sélectionner le groupe
    await utilisateur.selectOptions(
      screen.getByRole('combobox', { name: 'Groupe' }),
      '1'
    );

    // Soumettre le formulaire
    await utilisateur.click(
      screen.getByRole('button', { name: 'Créer l’événement' })
    );

    // Vérifier la redirection vers l'événement créé
    expect(await screen.findByText('Événement créé : 42')).toBeInTheDocument();
  });
});
