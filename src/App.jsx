import Carte from './components/Carte.jsx'
import FicheMembre from './components/FicheMembre.jsx'
import { members } from './data/members.js'

export default function App() {
    return (
        <Carte className="carte-sombre">
            <FicheMembre membre={members[0]} />
        </Carte>
    )
}
