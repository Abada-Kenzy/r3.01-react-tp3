import Carte from './components/Carte.jsx'
import Salut from './components/Salut.jsx'

export default function App() {
    return (
        <Carte className="carte-sombre">
            Membres de ReactCamp
            <Salut prenom="Alice" nom="Martin" ville="Paris" />
            <Salut prenom="Bob" nom="Leroy" ville="Lyon" />
            <p>Bienvenue dans l’équipe !</p>
        </Carte>
    )
}
