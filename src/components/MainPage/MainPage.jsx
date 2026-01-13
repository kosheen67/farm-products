import About from './About/About'
import CompareList from './CompareList/CompareList'
import './MainPage.module.css'


const MainPage = (props) => {
    return (<>
        <About />
        <CompareList compareList={props.compareList} />
    </>)
}

export default MainPage