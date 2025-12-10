const form = document.querySelector('form')
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('.results')
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    if(height == '' || height < 0 || isNaN(height))
    {
        results.innerHTML = "Please enter valid input for height!";
    }
    else if(weight == '' || weight < 0 || isNaN(weight))
    {
        results.innerHTML = "Please enter valid input for weight!";
    }
    else
    {
        results.innerHTML = `<span>${bmi}</span>`
        results.style.display = "inline-block"
        results.style.backgroundColor = "#0BA6DF"
        results.style.color = "white"
    }

    const less = document.querySelector('#less')
    const normal = document.querySelector('#normal')
    const over = document.querySelector('#over')
    if (bmi<18.6)
    {
        less.style.color = "#08CB00";
    }
    else if (bmi>=18.6 && bmi<=24.9)
    {
        normal.style.color = "#08CB00";
    }
    else if(bmi>24.9)
    {
        over.style.color = "#08CB00";
    }
})