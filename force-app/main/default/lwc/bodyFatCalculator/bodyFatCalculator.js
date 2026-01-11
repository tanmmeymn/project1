import { LightningElement, } from 'lwc';
import Body_Fat_Percentage__c from '@salesforce/schema/Body_Fat_Percentage__c';
import Name from '@salesforce/schema/Body_Fat_Percentage__c.Name';
import First_Name from '@salesforce/schema/Body_Fat_Percentage__c.First_Name__c';
import Last_Name from '@salesforce/schema/Body_Fat_Percentage__c.Last_Name__c';
import Email from '@salesforce/schema/Body_Fat_Percentage__c.Email__c';
import User_Body_Fat_Perentage__c from '@salesforce/schema/Body_Fat_Percentage__c.User_Body_Fat_Perentage__c';
export default class BodyFatCalculator extends LightningElement {
    emailBodyFatPercentage;
    objectApiName = Body_Fat_Percentage__c;
    
    recordId;
    showUserForm = false;
    firstName = First_Name;//
    lastName = Last_Name;//lastName
    email = Email;
    name = Name;
    userBodyFatPercentage = User_Body_Fat_Perentage__c;
    showUserForm = false;
    isFitnessInfo = false;
    neck;
    waist;
    height;
    hip;
    isFemale = false;
    bodyFatPercentage = "";
    showResult = false;
    isMale = false;


    inputHandler(event) {
        const name = event.target.name;
        const value = event.target.value;

        if (name === "neck") {
            this.neck = value;
            console.log("neck", this.neck);
        }
        else if (name === "waist") {
            this.waist = value;
            console.log("waist", this.waist);
        }
        else if (name === "height") {
            this.height = value;
            console.log("height", this.height);
        }
        else if (name === "hip") {
            this.hip = value;
            console.log("hip", this.hip);
        }
    }

    handleGenderChange(event) {
        const selectedValue = event.target.value;

        if (selectedValue === "male") {
            this.isMale = true;
            this.isFemale = false;
        }
        else {
            this.isMale = false;
            this.isFemale = true;
        }
    }

    submitHandler(event) {
        event.preventDefault();
        console.log("All variables ", this.neck, this.waist, this.height, this.hip, this.isFemale, this.isMale);
        this.calculatebodyFat();
    }

    calculatebodyFat() {
        let bodyFat = 0;
        if (this.neck && this.waist && this.height) {
            const neckValue = parseFloat(this.neck);
            const waistValue = parseFloat(this.waist);
            const heightValue = parseFloat(this.height);
           

            if (this.isFemale) {
                 const hipValue = parseFloat(this.hip);
                bodyFat = 163.205 * Math.log10(waistValue + hipValue - neckValue) - 97.684 * Math.log10(heightValue) - 78.387;
            } else {
                bodyFat = 86.01 * Math.log10(waistValue - neckValue) - 70.041 * Math.log10(heightValue) + 36.76;
            }

            if (bodyFat > 0) {
                this.bodyFatPercentage = bodyFat.toFixed(2) + '%';
            }
            else {
                this.bodyFatPercentage = "Entered values are incorrect.Please check and try again"
            }
           this.showResult = true;
            this.emailBodyFatPercentage = this.bodyFatPercentage
        }
    }

    submitBackHandler2() {
        this.showResult = false;
        this.isFitnessInfo = false;
        this.showUserForm = false;
        this.hip = "";
        this.height = ""
        this.waist = "";
        this.neck = "";
        this.isFemale = false;
        this.isMale = true;
        this.bodyFatPercentage = "";
    }

    submitBackHandler1() {
        this.isFitnessInfo = false
    }
    submitFitnessInfoHandler() {
        this.isFitnessInfo = true
    }

    getEmailReport() {
        this.showUserForm = true;

    }
    handleFormSuccess() {
        console.log("Inside handle success fun")
        this.submitBackHandler2();
       // this.submitBackHandler();//submitBackHandler2
        //this.isFitnessInfo=true;

    }
    handleSubmit() {
        console.log("email has been sent successfully")
    }

    submitBackHandler() {
        this.showUserForm = false;
        this.submitBackHandler2();
       // this.emailBodyFatPercentage = "";//submitBackHandler2()
    }


}