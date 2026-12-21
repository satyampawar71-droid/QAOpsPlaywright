const base = require('@playwright/test');
exports.customtest=base.test.extend(
{
    testDataForOrder: 
    {
username : "satyampawar71@gmail.com",
password : "Satyam@1109",
productName : "ZARA COAT 3"

    }
}


)