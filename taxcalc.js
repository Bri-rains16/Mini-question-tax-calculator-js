function Tax(salary){
    if(salary<13){
        return 0;}
    else if(salary<=20){
        return salary*0.05;
    }
    else if(salary<=30){
        return salary*0.10;
    }
    else{
        return salary*0.20;
    }
}
function taxcalc(){
    let salary = Number(document.getElementById("SalaryRange").value);
    let result = document.getElementById("result");

    if (isNaN(salary)){
        result.innerText ="Please select a salary range";
        return;
    }
    let tax = Tax(salary);
    let finalSalary = salary - tax;

    result.innerText ="Tax amount: "+ tax+ "LPA | Salary after Tax"+ finalSalary + "LPA";
}