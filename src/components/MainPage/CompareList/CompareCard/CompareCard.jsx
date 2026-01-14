import classes from './CompareCard.module.css'

const CompareCard = (props) => {
    //Определяет дополнитульный класс фона
    const cardClass = props.group === 'Магазинные продукты'
        ? `${classes.compareCard} ${classes.compareCard__shop}`
        : classes.compareCard


    const subtitleClass = props.group === 'Магазинные продукты'
        ? `${classes.compareCard__subtitle} ${classes.compareCard__subtitle__shop}`
        : classes.compareCard__subtitle

    return (
        <>
            <article className={cardClass}>
                <div className={classes.compareCard__wrapper}>
                    <div className={classes.compareCard__titleWrapper}>
                        <img src={props.image} className={classes.compareCard__titleImage} />

                        <div className={classes.compareCard__infoWrapper}>
                            <span className={subtitleClass}>
                                {props.group}
                            </span>
                            <h3 className={classes.compareCard__title}>{props.title}</h3>
                        </div>
                    </div>
                    <p className={classes.compareCard__text}>{props.about}</p>
                </div>
            </article>
        </>
    )
}

export default CompareCard