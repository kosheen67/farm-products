import classes from './About.module.css'

const About = () => {
    return (
        <>
            <section className={classes.about}>
                <div className={classes.about__wrapper}>
                    <h1 className={classes.about__title}>
                        Магазин фермерских <br />продуктов с доставкой
                    </h1>
                    <p className={classes.about__text}>
                        Все продукты изготавливаются под заказ. Фермеры начинают готовить продукты за день до отправки заказа клиентам. Именно поэтому мы принимаем заказы заранее и доставляем продукты максимально свежими.
                    </p>
                </div>
            </section>
        </>
    )

}

export default About