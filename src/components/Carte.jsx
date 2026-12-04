export default function Carte({ children, className = '' }) {
    const classes = `carte ${className}`.trim()

    return <div className={classes}>{children}</div>
}
