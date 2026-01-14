import CompareCard from './CompareCard/CompareCard'
import BuyButton from './../../Header/Nav/BuyButton/BuyButton'
import classes from './CompareList.module.css'

const CompareList = (props) => {
    let compareCardElements = props.compareList.map((item) => {
        return (
            <li
                className={classes.compareList__item}
                key={item.id}>
                <CompareCard
                    image={item.image}
                    group={item.group}
                    title={item.title}
                    about={item.about}
                />

            </li>
        )
    })

    return (
        <>
            <section className={classes.compareList}>
                <h2 className={classes.compareList__title}>
                    Почему фермерские продукты лучше?
                </h2>
                <ul className={classes.compareList__list}>
                    {compareCardElements}
                </ul>
                <BuyButton>Купить</BuyButton>
            </section>
        </>
    )
}

export default CompareList