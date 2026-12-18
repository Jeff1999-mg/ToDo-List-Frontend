import { Link, useLocation } from 'react-router-dom'

function Header() {
    const { pathname } = useLocation()

    return (
        <header className="flex items-center justify-between gap-4 px-6 py-4 bg-surface border-b border-outline shadow-md sticky top-0 z-50">
            <Link to="/">
                <h1 className="text-[18px] font-bold">
                    Todo List
                </h1>
            </Link>
            {pathname !== '/login' && (
                <nav className="flex items-center justify-end gap-4">
                    <Link to="/sobre">
                        Sobre
                    </Link>


                    <Link
                        to="/login"
                        className="px-5 py-2 rounded-full bg-surface-raised border border-outline text-on-surface font-semibold hover:border-primary"
                    >
                        Entrar
                    </Link>
                </nav>
            )}

        </header>
    )
}

export default Header