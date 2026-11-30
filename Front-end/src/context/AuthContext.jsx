import {useState, useEffect} from 'react';
import * as api from '../api/auth.js';
import { AuthContext } from './authContextInstance.js';



export const AuthProvider = ({children: enfants}) => {
    const [utilisateur, setUtilisateur] = useState(null);
    const [chargement, setChargement] = useState(true);

    useEffect(() => {
        api.recupererMoi()
            .then((donnees) => setUtilisateur(donnees.data))
            .catch(() => setUtilisateur(null))
            .finally(() => setChargement(false));
    }, []);

    const seConnecter = async (identifiants) => {
        const donnees = await api.connecter(identifiants);
        setUtilisateur(donnees.data);
    };

    const seDeconnecter = async () => {
        try {
            await api.deconnecter();
        } finally {
            setUtilisateur(null);
        }
    };

    return (
        <AuthContext.Provider value={{ utilisateur, chargement, seConnecter, seDeconnecter }}>
            {enfants}
        </AuthContext.Provider>
    );
};

