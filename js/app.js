const daysLabel = document.querySelector('.day');
const monthLabel = document.querySelector('.month');
const yearLabel = document.querySelector('.year');

const inputDay = document.querySelector('#day');
const inputMonth = document.querySelector('#month');
const inputYear = document.querySelector('#year')

const errorMessage = document.querySelectorAll('.error-message');
const btnResult = document.querySelector('.btn-result');

const daysValue = document.querySelector('.days-value');
const monthValue = document.querySelector('.month-value');
const yearsValue = document.querySelector('.years-value');


btnResult.addEventListener('click', (e) => {
    e.preventDefault();
    //Obtener los valores de los inputs
    const day = document.querySelector('#day').value;
    //console.log('DAY: ', day);

    const month = document.querySelector('#month').value;
    //console.log('MONTH: ', month);

    const year = document.querySelector('#year').value;
    //console.log('YEAR: ', year);

    //Validar el rango de days;
    if (day === '') {
        inputDay.classList.add('error');
        daysLabel.classList.add('error');
        errorMessage[0].style.display = 'block';
        errorMessage[0].textContent = 'This field is required';
    } else if (isNaN(day)) {
        inputDay.classList.add('error');
        daysLabel.classList.add('error');
        errorMessage[0].style.display = 'block';
        errorMessage[0].textContent = 'The day must be a number';

    } else if (parseInt(day) < 1 || parseInt(day) > 31) {
        inputDay.classList.add('error');
        daysLabel.classList.add('error');
        errorMessage[0].style.display = 'block';
        errorMessage[0].textContent = 'Must be a valid day (1-31)';
    } else {
        inputDay.classList.remove('error');
        daysLabel.classList.remove('error');
        errorMessage[0].style.display = 'none';
        errorMessage[0].textContent = '';
    }


    //Validar el rango de Month
    if (month === '') {
        inputMonth.classList.add('error');
        monthLabel.classList.add('error');
        errorMessage[1].style.display = 'block';
        errorMessage[1].textContent = 'This field is required';
    } else if (isNaN(month)) {
        inputMonth.classList.add('error');
        monthLabel.classList.add('error');
        errorMessage[1].style.display = 'block';
        errorMessage[1].textContent = 'The month must be a number';

    } else if (parseInt(month) < 1 || parseInt(month) > 12) {
        inputMonth.classList.add('error');
        monthLabel.classList.add('error');
        errorMessage[1].style.display = 'block';
        errorMessage[1].textContent = 'Must be a valid Month (1-12)';
    } else {
        inputMonth.classList.remove('error');
        monthLabel.classList.remove('error');
        errorMessage[1].style.display = 'none';
        errorMessage[1].textContent = '';
    }
    
    //Obtener el año actual
    const yearNow = new Date().getFullYear();
    
    //Validar el rango de Year
    if (year === '') {
        inputYear.classList.add('error');
        yearLabel.classList.add('error');
        errorMessage[2].style.display = 'block';
        errorMessage[2].textContent = 'This field is required';
    } else if (isNaN(year)) {
        inputYear.classList.add('error');
        yearLabel.classList.add('error');
        errorMessage[2].style.display = 'block';
        errorMessage[2].textContent = 'The year must be a number';

    } else if (parseInt(year) < 1900 || parseInt(year) > yearNow) {
        inputYear.classList.add('error');
        yearLabel.classList.add('error');
        errorMessage[2].style.display = 'block';
        errorMessage[2].textContent = `Must be a valid year (1900 - ${yearNow})`;
    } else {
        inputYear.classList.remove('error');
        yearLabel.classList.remove('error');
        errorMessage[2].style.display = 'none';
        errorMessage[2].textContent = '';
    }

    //Validar que day, month y year no tengan la clase error
    if(!inputDay.classList.contains('error') && !inputMonth.classList.contains('error') && !inputYear.classList.contains('error')){

        const agePeople = new Date(year, month-1, day) 
        const currentDate = new Date()

        // Fecha de nacimiento
        const yearBirth = agePeople.getFullYear();
        const monthBirth = agePeople.getMonth();
        const dayBirth = agePeople.getDate();

        //Fecha actual
        const yearCurrent = currentDate.getFullYear();
        const monthCurrent = currentDate.getMonth();
        const dayCurrent = currentDate.getDate();

        let years = yearCurrent - yearBirth;

        if( monthCurrent < monthBirth ){
            years = years - 1;
        } else if( monthCurrent === monthBirth && dayCurrent < dayBirth ) {
            years = years - 1;
        }


        let months = monthCurrent - monthBirth;

        if ( dayCurrent < dayBirth ) {
            months = months - 1;
        }

        if( months < 0 ){
            months = months + 12;
        }

        let days;
        
        if( dayCurrent >= dayBirth ){
            days = dayCurrent - dayBirth;
        } else {
            const daysInPreviousMonth = new Date(yearCurrent, monthCurrent, 0).getDate();
            days = daysInPreviousMonth - dayBirth + dayCurrent;
        }
        //Mostrar los resultados
        daysValue.textContent = days;
        monthValue.textContent = months;
        yearsValue.textContent = years;

    } else {
        console.log('Caso contrario');
    }


})




