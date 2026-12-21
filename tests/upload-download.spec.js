  const ExcelJs = require('exceljs');
  const {test,expect}=require('@playwright/test')

async function writeexcelTest(searchText,replaceText,change,filePath) {


const workbook = new ExcelJs.Workbook();

await workbook.xlsx.readFile(filePath)

const worksheet = workbook.getWorksheet('Sheet1');
const output= await readExcel(worksheet,searchText);
  
const cell =worksheet.getCell( output.row,output.column+change.colChange);
cell.value= replaceText;
await workbook.xlsx.writeFile(filePath);
}



 async function readExcel(worksheet,searchText)
 {
    let output={row:-1,column:-1};
   worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            if(cell.value=== searchText )
                {
           output.row=rowNumber;  
           output.column=colNumber;       
                }

        });

    });
    return output;
}
//Update Mango price to 360
//writeexcelTest("Banana",350,{rowCHnage:0,colChange:2},"C:\\Users\\satyam\\Excelfilepath\\excelDownloadTest.xlsx");


test('upload download excel validations', async({page}) => {
     const textSearch= "Mango";
     const updateValue= '350';
   await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

   const downloadPromise = page.waitForEvent('download');

   await page.getByRole("button",{name:'Download'}).click();

   const download = await downloadPromise; // CHANGE 1

   const filePath = "C:\\Users\\satyam\\Downloads\\download.xlsx";

   await download.saveAs(filePath); // CHANGE 2

   await writeexcelTest(
       textSearch,
       350,
       {rowChange:0,colChange:2},
       filePath
   );

   await page.locator("#fileinput").setInputFiles(filePath);
   const textLocator=await page.getByText(textSearch);
   const desiredRow= await page.getByRole("Row").filter({has:textLocator});
   expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);

});
