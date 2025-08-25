class CalculatorPage{

    getCurrentAge(){
        return $("#current-age");
    }
    getRetirementAge(){
        return $("#retirement-age");
    }
    getCurrentIncome(){
        return $("#current-income");
    }
    getSpouseIncome(){
        return $("#spouse-income");
    }
    getCurrentTotalSavings(){
        return $("#current-total-savings");
    }
    getCurrentAnnualSavings(){
        return $("#current-annual-savings");
    }
    getSavingsIncreaseRate(){
        return $("#savings-increase-rate");
    }
    getSocialSecurityBenefits(option) {
        console.log("Option selected: " + option);
        return $("//input[@name='social-security-benefits']/following::label[text()='" + option + "']");
    }
    getMaritalStatus(option){
        console.log("Option selected: " + option);
        return $("//input[@name='marital-status']/following::label[text()='" + option + "']");
    }
    getSocialSecurityOverrideAmount(){
        return $("#social-security-override");
    }
    getAdjustDefaultCalculator(){
        return $("//*[text()='Adjust default values']");
    }
    getAdditionalIncome(){
        return $("#additional-income");
    }   
    getRetirementDuration(){
        return $("#retirement-duration");
    }
    getRetirementAnnualIncome(){
        return $("#retirement-annual-income");
    }
    getPreRetirementROI(){
        return $("#pre-retirement-roi");
    }
    getPostRetirementROI(){
        return $("#post-retirement-roi");
    }
    getSaveChangesButton(){
        return $("//*[text()='Save changes']");
    }   
    getCalculateButton(){
        return $("//*[text()='Calculate']");
    }
    getAlertDescription(){
        return $("#calculator-input-alert-desc");
    }
    getInvalidAgeAlert(){
        return $("#invalid-current-age-error");
    }
    getInvalidRetirementAgeAlert(){
        return $("#invalid-retirement-age-error");
    }
    getInvalidCurrentIncomeAlert(){ 
        return $("#invalid-current-income-error");
    }
    getInvalidTotalSavingsAlert(){
        return $("#invalid-current-total-savings-error");
    }
    getInvalidAnnualSavingsAlert(){
        return $("#invalid-current-annual-savings-error");
    }
    getInvalidSavingsIncreaseRateAlert(){
        return $("#invalid-savings-increase-rate-error");
    }
}
export default new CalculatorPage();