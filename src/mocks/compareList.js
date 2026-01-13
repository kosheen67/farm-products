import tastyFood from '../assets/tastyFood.png';
import naturalProducts from '../assets/naturalProducts.png';
import badProducts from '../assets/badProducts.png';
import noMeat from '../assets/noMeat.png';

const compareList = [
    {
        id: 0,
        image: tastyFood,
        group: 'Фермерские продукты',
        title: 'Еда намного вкуснее',
        about: 'Домашняя колбаса из мяса, соли и специй и колбаса из магазина — два настолько разных продукта, что они даже не родственники'
    },


    {
        id: 1,
        image: badProducts,
        group: 'Магазинные продукты',
        title: 'Просроченные продукты',
        about: 'Из-за большого количество товара сотрудники магазинов не успевают своевременно производить замену товара'
    },
    {
        id: 2,
        image: naturalProducts,
        group: 'Фермерские продукты',
        title: 'Натуральные продукты',
        about: 'Поставляем местные органические продукты выращенные без пестицидов и химических удобрений.'
    },
    {
        id: 3,
        image: noMeat,
        group: 'Магазинные продукты',
        title: 'Некачественное мясо',
        about: 'Мясные полуфабрикаты, в которых содержится чрезмерно много натрия, вредных жиров, консервантов'
    },
]

export default compareList;