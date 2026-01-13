import classes from './PageWrapper.module.css'
import Header from './../Header/Header'
import MainPage from '../MainPage/MainPage';
import Footer from '../Footer/Footer';

const PageWrapper = (props) => {
    return (
        <>
            <Header />
            <main className={classes.pageWrapper__main}>
                <MainPage compareList={props.compareList} />
            </main>
            <Footer />
        </>
    );
}

export default PageWrapper