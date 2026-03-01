const{test, expect}=require('@playwright/test');
const path = require('path');

test.only('E2E Scenario',async({page})=>
{
    const email = 'gharsele96@gmail.com';
    const products = page.locator("//div[@class='card-body']");
    const productName = 'ADIDAS ORIGINAL';
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("//input[@id='userEmail']").fill(email);
    await page.locator("//input[@id='userPassword']").fill("Sachin@0014");
    await page.locator("//input[@id='login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator("//div[@class='card-body']//b").first().waitFor();
    const listofProduct = await page.locator("//div[@class='card-body']//b").allTextContents();
    console.log(listofProduct);
    //Select one product
   const count = await products.count();

   for(let i=0; i<count; i++)
   {
    if(await products.nth(i).locator("b").textContent() === productName)
    {
        //add to cart
        await products.nth(i).locator("text= Add To Cart").click();
        break;
    }
   }
    await page.locator("//button[contains(text(),'Cart ')]").click();
    await page.locator("//div[@class='cart']//li").first().waitFor();
    const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text='Checkout'").click();
    await page.locator("//input[@placeholder='Select Country']").pressSequentially("ind",{delay:100});
    const dropdown = page.locator("//section[contains(@class,'ta-results')]");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0; i<optionsCount; ++i)
    {
      const text = await dropdown.locator("button").nth(i).textContent();
      if(text === " India")
      {
        await dropdown.locator("button").nth(i).click();
        break;
      }
    }

    await  expect(page.locator("//div[contains(@class,'user__name')]/label")).toHaveText(email);
    
    await page.locator("//a[contains(@class,'action__submit')]").click();
    await page.locator("//h1[contains(@class,'hero-primary')]").waitFor();
    await expect(page.locator("//h1[contains(@class,'hero-primary')]")).toHaveText(" Thankyou for the order. ");
    const orderID = await page.locator("//td[contains(@class,'em-spacer-1')]/label[@class='ng-star-inserted']").textContent();
    console.log(orderID);

    await page.locator("//button[contains(text(),'ORDERS')]").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("//tbody/tr");

    for(let i=0; i<rows.count(); ++i )
    {
       const roworderId = await rows.nth(i).locator("th").textContent();

       if(orderID.includes(roworderId))
       {
            await rows.nth(i).locator("button").first().click();
            break;
       }
    }
    const orderIdDetails  = await page.locator("//div[@class='col-text -main']").textContent();
    expect(orderID.includes(orderIdDetails)).toBeTruthy();
 
    
});