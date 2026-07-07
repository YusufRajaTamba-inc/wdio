@ProjectKey-BAE
Feature: Agent News Apps

    Background: 
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page

    @BAE-T1038
    Scenario: As An Agent I Want to See Loyalty Program
        When Agent navigate to agent news page
        Then Check loyalty program page
