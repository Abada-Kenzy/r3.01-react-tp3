export default function Salut({ prenom, nom, ville }) {
    if (!ville) {
        return <p>Bonjour {prenom} {nom} ! Bienvenue sur ReactCamp.</p>
    }

    return <p>Bonjour {prenom} {nom}, de {ville} !</p>
}
