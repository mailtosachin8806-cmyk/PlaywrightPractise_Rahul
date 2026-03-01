const{test, expect}=require('@playwright/test');


test('First Dropdown Playwright test',async ({page})=>
{
    //playwright code--> chrome - plugins/cookies
    //  const context =await browser.newContext();
    //  const page= await context.newPage();
    //page will initialize above two steps
    const cardTitles = page.locator("(//div[@class='card-body']//a)");
    await  page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //   await page.pause();
    await page.locator("//input[@id='username']").fill("rahulshettyacademy");
    await page.locator("//input[@id='password']").fill("learning");

    await page.locator("//input[@id='signInBtn']").click();
    // await console.log(page.locator("//strong[contains(text(), 'Incorrect')]").textContent());
    // await expect((page.locator("//strong[contains(text(), 'Incorrect')]"))).toContainText('Incorrect'); 
    await console.log("sign in button cliclk");
    await cardTitles.first().waitFor();
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

})

test('UI Dropdown handling', async({page})=>
{
    await  page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //   await page.pause();
    await page.locator("//input[@id='username']").fill("rahulshettyacademy");
    await page.locator("//input[@id='password']").fill("learning");
    const Dropdown = page.locator("//select[@class='form-control']");
    const documentlink = page.locator("//*[contains(text(),'InterviewQues/ResumeAssistance/Material')]");
    await Dropdown.selectOption('Consultant');
   // console.log(await page.locator("//select[@class='form-control']").textContent());
    await page.locator("//span[@class='radiotextsty']").last().click();
    await page.locator("//button[@id='okayBtn']").click();
    expect(page.locator("//span[@class='radiotextsty']").last()).toBeChecked();
    console.log(await page.locator("//span[@class='radiotextsty']").last().isChecked());
    await page.locator("//input[@id='terms']").click();
    await expect(page.locator("//input[@id='terms']")).toBeChecked();
    await page.locator("//input[@id='terms']").uncheck();
    expect(await page.locator("//input[@id='terms']").isChecked()).toBeFalsy();
    await expect(documentlink).toHaveAttribute("class","blinkingText");

    
})

test('Window Handlings', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await  page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //   await page.pause();
    await page.locator("//input[@id='username']").fill("rahudemy");
    await page.locator("//input[@id='password']").fill("learning");
    const Dropdown = page.locator("//select[@class='form-control']");
    const documentlink = page.locator("//*[contains(text(),'InterviewQues/ResumeAssistance/Material')]");
    await Dropdown.selectOption('Consultant');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentlink.click(),
    ])
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    await console.log(arrayText);
    const domianname = arrayText[1].split(" ")[0].trim();
    await console.log(domianname);
    await page.locator("//input[@id='username']").fill(domianname);
  //  await page.pause();
    console.log(await page.locator("//input[@id='username']").inputValue());
})

test("Popup Validation", async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();
    await page.locator("//input[@id='show-textbox']").click();
    await expect(page.locator("//input[@id='displayed-text']")).toBeVisible();
    await page.locator("//input[@id='hide-textbox']").click();
    await expect(page.locator("//input[@id='displayed-text']")).toBeHidden();
    await page.pause();

})

test("Java Alert PopUP", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    page.on('dialog', dialog => dialog.accept());
    await page.locator("//input[@id='confirmbtn']").click();
   // await page.locator("//input[@id='confirmbtn']").screenshot({path:'partialScreenshot.png'}); 
    await page.locator("//button[@id='mousehover']").hover();
  //  await page.screenshot({path : 'screenshot.png'})
})

// test("Download and upload excel files", async({page})=>
// {
//     await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
//     const downloadPromise  = page.waitForEvent('download');
//     await page.locator("//button[@id='downloadButton']").click();
//     await downloadPromise;
//     await page.locator("//button[@id='fileinput']").click();
//     await page.locator("//button[@id='fileinput']").setInputFiles("C:/Users/LENOVO/Downloads/Rahul_Sheety_Excel.xlsx");
// })