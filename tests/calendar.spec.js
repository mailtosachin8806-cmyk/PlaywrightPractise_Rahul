const{test,spec}= require('@playwright/test')

test.only("UI Calender Handling", async({page})=>
{

    const monthNumber = "7";
    const date = "25";
    const year = "2027";

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator("//div[@class='react-date-picker__inputGroup']").first().waitFor();
    await page.locator("//div[@class='react-date-picker__inputGroup']").click();
    await page.locator("//button[@class='react-calendar__navigation__label']").click();
    await page.locator("//button[@class='react-calendar__navigation__label']").click();
    await page.getByText(year).click();
    await page.locator("//button[contains(@class,'react-calendar__tile')]").nth(monthNumber-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();

}
)