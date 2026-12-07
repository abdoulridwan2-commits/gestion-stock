// Rôle : configurer axios une seule fois pour tout le projet.
import axios from "axios";

const api = axios.create({
  // En ligne : Render. Sur ton ordinateur : Django local.
  baseURL: import.meta.env.PROD
    ? "https://stocktogo.onrender.com/api"
    : "http://127.0.0.1:8000/api",
});

// Ajoute le token avant chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

// Si le token est refusé (401), retour à la page de connexion
api.interceptors.response.use(
  (reponse) => reponse,
  (erreur) => {
    if (erreur.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      window.location.href = "/connexion";
    }
    return Promise.reject(erreur);
  },
);

export default api;
