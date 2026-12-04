import Avatar from './Avatar.jsx'
import Carte from './Carte.jsx'
import Salut from './Salut.jsx'

export default function ListeMembres({ membres }) {
    return (
        <div className="liste-membres">
            {membres.map((membre) => {
                return (
                    <Carte key={membre.id}>
                        <div className="membre-header">
                            <Avatar {...membre} />
                        </div>
                        <div className="membre-info">
                            <Salut {...membre} />
                        </div>
                    </Carte>
                )
            })}
        </div>
    )
}
