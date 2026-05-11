// Write a program that returns the tax amount you will
//  pay based on your subtotal and using a tax rate of 8%

let taxRate = 0.08;
let priceWithoutTax = 1;
let taxCalculated  = 0;

function taxAmount(priceWithoutTaxValue){
    taxCalculated = priceWithoutTaxValue * taxRate;
    return taxCalculated;
}

console.log(taxAmount(priceWithoutTax));