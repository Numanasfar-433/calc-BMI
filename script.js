'use strict';

const userInputWeight = document.getElementById('weight');
const userInputHeight = document.getElementById('height');
const calculateBtn = document.getElementById('calculateBtn');
const bmiValue = document.getElementById('bmiValue');
const bmiCategory = document.getElementById('bmiCategory');
const resetBtn = document.getElementById('resetBtn');

let userWeight;
let userHeight;

const calcBMI = function(){
    userWeight = userInputWeight.value;
    userHeight = userInputHeight.value;
    const heightInMetre = userHeight / 100;
    const bmi = Number((userWeight / (heightInMetre * heightInMetre)).toFixed(2));
    return bmi;
}
calculateBtn.addEventListener('click', () => {
    if(userInputHeight.value === '' || userInputWeight.value === ''){
        bmiCategory.textContent = 'Please enter valid values';
        return;
    }
    console.log(userHeight, userWeight);
    const bmi = calcBMI();
    console.log(bmi);
    bmiValue.textContent = bmi;
    showCategory(bmi);
})

function showCategory(bmi){
    if(bmi < 18.5){
    bmiCategory.textContent = 'UnderWeight';
    } else if(bmi < 25){
        bmiCategory.textContent = 'Normal';
    } else if(bmi < 30){
        bmiCategory.textContent = 'OverWeight';
    } else{
        bmiCategory.textContent = 'Obese';
    }
}

resetBtn.addEventListener('click', function(){
    userInputHeight.value = '';
    userInputWeight.value = '';
    bmiValue.textContent = '--';
    bmiCategory.textContent = '--';
})