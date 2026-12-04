import Carte from './Carte.jsx'
import FicheMembre from './FicheMembre.jsx'

export default function ListeMembres({ members }) {
    return (
        <div className="liste-membres">
            {members.map((membre) => (
                <Carte key={membre.id}>
                    <FicheMembre membre={membre} />
                </Carte>
            ))}
        </div>
    )
}
