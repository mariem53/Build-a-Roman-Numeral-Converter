
const convertButton = document.getElementById('convert-btn');
const result = document.getElementById('output');
function ConvertR(){
    const  decimalValue = document.getElementById('number').value.trim();
    if (decimalValue ==="") {
        return result.innerHTML="Please enter a valid number";
    }
    else if (parseInt(decimalValue,10) <= -1){
        return result.innerHTML="Please enter a number greater than or equal to 1";
    }
    else if(parseInt(decimalValue,10) >= 4000){
        return result.innerHTML="Please enter a number less than or equal to 3999";
    }
    else{
    let nb= parseInt(decimalValue,10);
    const romanNumerals = [
  { value: 1000, symbol: "M" },
  { value: 900,  symbol: "CM" },
  { value: 500,  symbol: "D" },
  { value: 400,  symbol: "CD" },
  { value: 100,  symbol: "C" },
  { value: 90,   symbol: "XC" },
  { value: 50,   symbol: "L" },
  { value: 40,   symbol: "XL" },
  { value: 10,   symbol: "X" },
  { value: 9,    symbol: "IX" },
  { value: 5,    symbol: "V" },
  { value: 4,    symbol: "IV" },
  { value: 1,    symbol: "I" }
];
  let res = "";
  for (let i = 0; i < romanNumerals.length; i++) {
    while (nb>=romanNumerals[i].value){
        res+=romanNumerals[i].symbol;
        nb-=romanNumerals[i].value;
    }
  }
  result.innerHTML=res;
    }
}