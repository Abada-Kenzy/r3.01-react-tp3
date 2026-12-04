import ListeMembres from './components/ListeMembres.jsx'
import { members } from './data/members.js'

export default function App() {
    return <ListeMembres members={members} />
}
