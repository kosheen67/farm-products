import classes from './CompareCard.module.css'
import tastyFood from '../../../../assets/tastyFood.png'

const CompareCard = (props) => {
    return (
        <>
            <article className={classes.compareCard}>
                <div className={classes.compareCard__wrapper}>
                    <div className={classes.compareCard__titleWrapper}>
                        <img src={props.image} className={classes.compareCard__titleImage} />

                        <div className={classes.compareCard__infoWrapper}>
                            <span className={classes.compareCard__subtitle}>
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