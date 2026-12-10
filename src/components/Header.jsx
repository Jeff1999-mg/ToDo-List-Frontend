
import { Link, useLocation } from 'react-router-dom'

function Header() {
    const { pathname } = useLocation()
    return (
        <header className="flex items-center justify-between gap-4 px-6 py-4 bg-surface border-b border-outline shadow-md sticky top-0 z-50">
            <nav>
                <Link to="/">
                    Início
                </Link>
                <Link to="/sobre">
                    Sobre
                </Link>
                {pathname !== '/login' ? (
                    <Link
                        to="/login"
                        className="px-5 py-2 rounded-full bg-surface-raised border border-outline text-on-surface font-semibold hover:border-primary"
                    >
                        Entrar
                    </Link>
                ) : null}
            </nav>
        </header>
    )
}

export default Header
