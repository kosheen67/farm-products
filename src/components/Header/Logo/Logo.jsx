import './Logo.module.css'

const Logo = () => {
    return (<>
        <a href='#' className='logo__link'>
            <img src='../../../assets/logo-farmer.svg' alt='логотип' />
            <span className='logo__text'>Фермерские продукты</span>
        </a>
    </>)
}

export default Logo