import { MovieData } from './movie';

const lorem =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

// Les 3 fiches de film de départ, avec une séance par jour
const FILMS = [
  { title: 'La soupe au champignon', imageUrl: '/img/la%20soupe.webp', horaire: '18:00' },
  { title: "Avenger's start game", imageUrl: '/img/avenger.webp', horaire: '20:30' },
  { title: 'Il faut abandonner le soldat Rayan', imageUrl: '/img/soldat.webp', horaire: '22:30' },
];

// Programmation du 28/11/2026 au 31/12/2026 (bouton "Ajouter les films de démo" dans l'admin)
function genererProgrammation(): MovieData[] {
  const seances: MovieData[] = [];
  const jour = new Date(Date.UTC(2026, 10, 28));
  const fin = new Date(Date.UTC(2026, 11, 31));
  while (jour <= fin) {
    const date = jour.toISOString().slice(0, 10);
    FILMS.forEach((f) => seances.push({ ...f, description: lorem, date }));
    jour.setUTCDate(jour.getUTCDate() + 1);
  }
  return seances;
}

export const DEMO_FILMS: MovieData[] = genererProgrammation();
