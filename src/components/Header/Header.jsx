import './Header.module.css'
import Logo from './Logo/Logo'
import Nav from './Nav/Nav'

const Header = () => {
    return (<>
        <header className="header">
            <Logo />
            <Nav />
        </header>
    </>)
}

export default Header