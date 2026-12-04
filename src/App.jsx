import Salut from './components/Salut.jsx'
import Carte from './components/Carte.jsx'
import FicheMembre from './components/FicheMembre.jsx'
import ListeMembres from './components/ListeMembres.jsx'
import { members } from './data/members.js'

export default function App() {
    return (
        <div>
            <Salut prenom="Alice" nom="Martin" />
            <Salut prenom="Bob" nom="Leroy" ville="Paris" />

            <Carte className="carte-sombre">
                <Salut prenom="Bob" nom="Leroy" ville="Paris" />
                <Salut prenom="Alice" nom="Martin" />
            </Carte>

            <FicheMembre membre={{
                prenom: 'alice',
                nom: 'Martin',
                age: 22,
                ville: 'Lyon',
                email: 'alice@reactcamp.dev',
            }} />

            <ListeMembres membres={members} />
        </div>
    )
}
