import classes from './Logo.module.css'
import logoFarmer from '../../../assets/logo-farmer.png'

const Logo = () => {
    return (<>
        <a href='/' className={classes.logo__link}>
            <img src={logoFarmer} alt='логотип' />
            <span className={classes.logo__text}>Фермерские продукты</span>
        </a>
    </>)
}

export default Logo