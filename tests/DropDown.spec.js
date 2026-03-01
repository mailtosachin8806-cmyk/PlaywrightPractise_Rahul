const{test, expect} = require("@playwright/test")

test.only('Dropdown', async({page})=>
{
    await page.goto('https://testautomationpractice.blogspot.com/');
    //Multiple ways to select dropdown

  //  await page.locator("//select[@id='country']").selectOption({label:'Japan'});  //label ('Visible select')
 //   await page.locator("//select[@id='country']").selectOption('Japan');//visible select
    //   await page.locator("//select[@id='country']").selectOption({value:'uk'});// by using value
 //      await page.locator("//select[@id='country']").selectOption({index:1}); //by index
  //  await page.locator("//select[@id='country']",'Japan'); //by text
 //  await page.pause();


//Asertions
//1) Check number of options in dropdown- Approach1
    // const options =await page.locator("//select[@id='country']/option")
    // await expect(options).toHaveCount(10);

//2) check number of options in dropdown = Approach2
    // const options = await page.$$("//select[@id='country']/option")
    // console.log("Number of options:", options.length);
    // await expect((await options).length).toBe(10);

//3) Check presence of value in the dropdown - Approach1
    // const options = await page.locator("#country option").allTextContents();
    // const trimmedOptions = options.map(option => option.trim());
    // expect(trimmedOptions).toContain('India');

//4) Check presence of value in the dropdown - Using looping
     const options = await page.$$('#country option')

   for (const option of options) {
  const value = await option.textContent();
  if (value.includes('India')) {
    console.log('India is present');
    break;
  }
}


}
)