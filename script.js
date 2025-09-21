let ratting = document.getElementById('current-rating');
let friest_section = document.getElementsByClassName('frist-section')[0];
let second_section = document.getElementsByClassName('second-section')[0];
let one = document.getElementById('one');
let two = document.getElementById('two');
let three = document.getElementById('three');
let four = document.getElementById('four');
let five = document.getElementById('five');
let submitbtn = document.getElementById('submit');


one.addEventListener('click', function() {
    ratting.innerText = one.innerText;
    one.style.backgroundColor = 'white';
    one.style.color = '#272e38';
    two.style.backgroundColor = '#272E38';
    two.style.color = 'gray';
    three.style.backgroundColor = '#272E38';
    three.style.color = 'gray';
    four.style.backgroundColor = '#272E38';
    four.style.color = 'gray';
    five.style.backgroundColor = '#272E38';
    five.style.color = 'gray';
});

two.addEventListener('click', function() {
    ratting.innerText = two.innerText;
    two.style.backgroundColor = 'white';
    two.style.color = '#272e38';
    one.style.backgroundColor = '#272E38';
    one.style.color = 'gray';
    three.style.backgroundColor = '#272E38';
    three.style.color = 'gray';
    four.style.backgroundColor = '#272E38';
    four.style.color = 'gray';
    five.style.backgroundColor = '#272E38';
    five.style.color = 'gray';
});

three.addEventListener('click', function() {
    ratting.innerText = three.innerText;
    three.style.backgroundColor = 'white';
    three.style.color = '#272e38';
    one.style.backgroundColor = '#272E38';
    one.style.color = 'gray';
    two.style.backgroundColor = '#272E38';
    two.style.color = 'gray';
    four.style.backgroundColor = '#272E38';
    four.style.color = 'gray';
    five.style.backgroundColor = '#272E38';
    five.style.color = 'gray';
});

four.addEventListener('click', function() {
    ratting.innerText = four.innerText;
    four.style.backgroundColor = 'white';
    four.style.color = '#272e38';
    one.style.backgroundColor = '#272E38';
    one.style.color = 'gray';
    two.style.backgroundColor = '#272E38';
    two.style.color = 'gray';
    three.style.backgroundColor = '#272E38';
    three.style.color = 'gray';
    five.style.backgroundColor = '#272E38';
    five.style.color = 'gray';
});

five.addEventListener('click', function() {
    ratting.innerText = five.innerText;
    five.style.backgroundColor = 'white';
    five.style.color = '#272e38';
    one.style.backgroundColor = '#272E38';
    one.style.color = 'gray';
    two.style.backgroundColor = '#272E38';
    two.style.color = 'gray';
    three.style.backgroundColor = '#272E38';
    three.style.color = 'gray';
    four.style.backgroundColor = '#272E38';
    four.style.color = 'gray';
});

submitbtn.addEventListener('click', function(){
    if(ratting.innerText == ''){
        alert('Please select an option');
        return;
    }
    friest_section.style.display = 'none';
    second_section.style.display = 'flex';
});
