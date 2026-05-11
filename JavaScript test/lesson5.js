// Write a program that returns the tax amount you will
//  pay based on your subtotal and using a tax rate of 8%

let taxRate = 0.08;
let priceWithoutTax = 1;
let fullPrice = 0;
function calculateFullPrice(taxRateValue){
    fullPrice = priceWithoutTax + taxRateValue;
    return fullPrice;
}
fullPrice = calculateFullPrice(taxRate);
console.log(fullPrice);

function taxAmount(priceWithoutTaxValue){
    taxCalculated = priceWithoutTaxValue * 0.08;
    return taxCalculated;
}
console.log(taxAmount);