import Avatar from './Avatar.jsx'
import InfosPersonnelles from './InfosPersonnelles.jsx'
import Salut from './Salut.jsx'

export default function FicheMembre({ membre }) {
    return (
        <div className="membre-header">
            <Avatar {...membre} />
            <div className="membre-info">
                <Salut {...membre} />
                <InfosPersonnelles {...membre} />
            </div>
        </div>
    )
}
