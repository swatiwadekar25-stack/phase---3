function calculate(){
    const bill = parseInt(document.getElementById('billAmount').value);
    const tip = parseInt(document.getElementById('tipPercent').value);

    const person  = parseFloat(document.getElementById('person').value);
    const result= document.getElementById('result');

    if(isNaN(bill)|| isNaN(tip)|| isNaN(person)|| person<=0){
      result.innerHTML="please enter valid values";
       return;
    }

    const tipAmount = (bill * tip)/100;
    const totalAmount = bill + tipAmount;
    const perPerson = totalAmount/person;

    result.innerHTML = `
     Total Amount : ${totalAmount.toFixed(2)} <br>
     Tip Amount : ${tipAmount.toFixed(2)} <br>
     Per person price : ${perPerson.toFixed(2)} <br>
`;
}

function reset(){
    document.getElementById('billAmount').value ='' ;
    document.getElementById('tipPercent').value = '';
    document.getElementById('person').value = '';
    document.getElementById('result').innerHTML= '';
}

     const arrow = document.getElementById("backArrow");
     arrow.addEventListener("click",function(){
     window.location.href = "index.html";
    });
























































// const Billamount = document.querySelector("#billamount");
// const Tippercentage = document.querySelector("#Tip-percentage");
// const calculate = document.querySelector("#calculate");
// const output = document.querySelector("#total-bill");


// Calculate.addEventListener("click",(e) => {
//     if(Billamount.value === ""|| Tippercentage.value === ""){
//         alert("please enter the values");
//         return;
//     } 
//     else{
//         const Billamountvalue = parseFloat(Billamount.value);
//         const TipPercentagevalue = parseFloat(TipPercentage.value);

//         console.log(Tippercentagevalue);

//         const Tipamount = Billamountvalue * (Tippercentagevalue/100);
//         const totalbill = Billamountvalue + Tipamount;
//         output.innerText = totalbill;
//     }
// });
