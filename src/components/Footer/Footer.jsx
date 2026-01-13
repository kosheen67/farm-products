import Logo from '../Header/Logo/Logo'
import classes from './Footer.module.css'

const Footer = () => {
    return (<>
        <footer className={classes.footer}>
            <Logo />
            <span className={classes.footer__copyright}>Создано 2021</span>
        </footer>
    </>)
}

export default Footer