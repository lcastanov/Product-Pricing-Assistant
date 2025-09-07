// Coding Challenge 02a

const productName = "Stanley 40oz Quencher"
let costPerUnit = 8.50
let basePrice = 45.00
let discountRate = 0.10
let salesTaxRate = 0.06
let fixedMonthlyCosts = 5000


let discountedPrice = basePrice * (1 - discountRate)
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate)
let profitPerUnit = finalPriceWithTax - costPerUnit
let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit)
let isProfitablePerUnit = profitPerUnit > 0


console.log("Product Name: " + productName)
console.log("Price with Student Discount before Taxes: $" + discountedPrice)
console.log("Final Discounted Price with taxes: $" + finalPriceWithTax)
console.log("Profit per Unit: $" + profitPerUnit)
console.log("Break-even units: " + breakEvenUnits)
console.log("Is there Profit per-Unit?: $" + isProfitablePerUnit)