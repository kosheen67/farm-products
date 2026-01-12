import './PageWrapper.module.css'
import Header from './../Header/Header'
import MainPage from '../MainPage/MainPage';
import Footer from '../Footer/Footer';

const PageWrapper = () => {
    return (
        <>
            <Header />
            <main className='page-wrapper__main'>
                <MainPage />
            </main>
            <Footer />
        </>
    );
}

export default PageWrapper