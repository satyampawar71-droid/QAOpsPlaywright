
import{test as baseTest} from '@playwright/test';
interface TestDataForOrder {
 username: string;
 password: string;
 productName: string;
}
export const customtest =baseTest.extend<{testDataForOrder:TestDataForOrder}>(
{
    testDataForOrder: 
    {
username : "satyampawar71@gmail.com",
password : "Satyam@1109",
productName : "ZARA COAT 3"

    }
}


)