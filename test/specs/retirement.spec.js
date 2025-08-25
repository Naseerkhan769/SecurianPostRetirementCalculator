import CalculatorPage from '../pageobjects/calculatorPage';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Get current file's directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Function to generate timestamp for screenshots
function getTimestamp() {
    const date = new Date();
    return date.toISOString()
        .replace(/[^0-9]/g, '')
        .slice(0, -3);
}

// Read JSON test data
const retirementdata = JSON.parse(
    readFileSync(join(__dirname, '../testdata/retirementData.json'), 'utf8')
);

describe('Securian Retirement Calculator', () => {
    retirementdata.forEach(({currentAge, retirementAge, currentIncome, spouseIncome, currentTotalSavings, currentAnnualSavings, savingsIncreaseRate,socialSecurityBenefits,maritalStatus,socialSecurityOverrideAmount,adjustDefaultCalculator,additionalIncome,retirementDuration,retirementAnnualIncome,preRetirementROI,postRetirementROI }) => {
    it('Retirement Calculator for Individuals', async () => {
        await browser.url('https://www.securian.com/insights-tools/retirement-calculator.html')
        await browser.maximizeWindow()
        await browser.pause(2000) // Wait for 2 seconds
        console.log("Title is: " + await browser.getTitle());
        await expect(await browser.getTitle()).toContain('How Much to Save for Retirement | Securian Financial')

        //accept cookies if displayed
        const cookieButton= await $("//button[@id='onetrust-accept-btn-handler']")
        if(await cookieButton.isDisplayed()){
            await cookieButton.click();
            await browser.pause(2000); // Wait for cookie banner to disappear
        }
        await browser.pause(2000) // Wait for 2 seconds
        //zoom out to 65% for optimal view
        await browser.execute(() => {
            document.body.style.zoom = '65%'
        });
        await CalculatorPage.getCurrentAge().setValue(currentAge);
        await CalculatorPage.getRetirementAge().setValue(retirementAge);
        await CalculatorPage.getCurrentIncome().click();
        await CalculatorPage.getCurrentIncome().setValue(currentIncome);
        await CalculatorPage.getSpouseIncome().click();
        await CalculatorPage.getSpouseIncome().setValue(spouseIncome);
        await CalculatorPage.getCurrentTotalSavings().click();
        await CalculatorPage.getCurrentTotalSavings().setValue(currentTotalSavings);
        await CalculatorPage.getCurrentAnnualSavings().setValue(currentAnnualSavings);
        await CalculatorPage.getSavingsIncreaseRate().setValue(savingsIncreaseRate);
        
        //select Social Security Benefits radio button based on input from JSON
        await CalculatorPage.getSocialSecurityBenefits(socialSecurityBenefits).click(); 
        if(socialSecurityBenefits === "Yes") {
        // Click social security benefits label
        await CalculatorPage.getMaritalStatus(maritalStatus).click();
        await CalculatorPage.getSocialSecurityOverrideAmount(socialSecurityOverrideAmount).click();
        await CalculatorPage.getSocialSecurityOverrideAmount().setValue(socialSecurityOverrideAmount);
        }

        //Adjust Default Calculator values based on input from JSON
        if(adjustDefaultCalculator === "Yes") {
        await CalculatorPage.getAdjustDefaultCalculator().click(); // Click Adjust default values label
        await CalculatorPage.getAdditionalIncome().click();
        await CalculatorPage.getAdditionalIncome().setValue(additionalIncome);
        await CalculatorPage.getRetirementDuration().setValue(retirementDuration);
        await CalculatorPage.getRetirementAnnualIncome().setValue(retirementAnnualIncome);
        await CalculatorPage.getPreRetirementROI().setValue(preRetirementROI);
        await CalculatorPage.getPostRetirementROI().setValue(postRetirementROI);
        await CalculatorPage.getSaveChangesButton().click(); // Save Changes button to Update the default values
        }

        await CalculatorPage.getCalculateButton().click();
        
        //Validation for mandatory fields
        if(currentAge=="" || retirementAge=="" || currentIncome=="" || currentTotalSavings=="" || currentAnnualSavings=="" || savingsIncreaseRate==""){
        await expect(CalculatorPage.getAlertDescription()).toHaveText('Please fill out all required fields')
        console.log("Alert displayed for missing mandatory fields")
        if(currentAge==""){
            await expect(CalculatorPage.getInvalidAgeAlert()).toHaveText('Input required')
        }else if(retirementAge==""){
            await expect(CalculatorPage.getInvalidRetirementAgeAlert()).toHaveText('Input required')
        }else if(currentIncome==""){
            await expect(CalculatorPage.getInvalidCurrentIncomeAlert()).toHaveText('Input required')
        }else if(currentTotalSavings==""){
            await expect(CalculatorPage.getInvalidCurrentTotalSavingsAlert()).toHaveText('Input required')
        }else if(currentAnnualSavings==""){
            await expect(CalculatorPage.getInvalidCurrentAnnualSavingsAlert()).toHaveText('Input required')
        }else if(savingsIncreaseRate==""){
            await expect(CalculatorPage.getInvalidSavingsIncreaseRateAlert()).toHaveText('Input required')         
        }
        console.log("Test completed for negative scenario with missing mandatory fields")
        }
        else{
        await browser.execute(() => {           
            window.scrollBy(0,95);    // Scroll down by 95 pixels to bring results into view
        });

        await expect($("//*[@id='result-message']"))
    .toBeDisplayed({ timeout: 10000 });

        //Steps to capture screenshot of results
        const timestamp = getTimestamp();
        const screenshotPath = `./test/screenshots/RetirementCalculator_${timestamp}.png`;
        await browser.saveScreenshot(screenshotPath);
    
        //Assert if Result is displayed after submitting the form
        const resultsExist = await $("#calculator-results-section").isDisplayed();
        expect(resultsExist).toBe(true, 'Calculator results section should be displayed');
        console.log("Results displayed: " + resultsExist);
    }
    })
})      
})