import classes from './BuyButton.module.css'

const BuyButton = ({ children }) => {
    return (<>
        <button type='button' className={classes.button}>
            {children}
        </button>
    </>)
}

export default BuyButton