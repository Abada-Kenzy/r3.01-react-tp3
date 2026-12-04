import Avatar from './Avatar.jsx'
import InfosPersonnelles from './InfosPersonnelles.jsx'

export default function FicheMembre({ membre }) {
    return (
        <div>
            <InfosPersonnelles {...membre} />
            <Avatar {...membre} />
        </div>
    )
}
