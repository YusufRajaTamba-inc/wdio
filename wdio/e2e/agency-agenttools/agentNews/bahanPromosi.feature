@ProjectKey-BAE
Feature: Agent News Apps

    Background: 
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page

    @BAE-T1024
    Scenario: As An Agent I Want to See Bahan Promotion
        When Agent navigate to agent news page
        Then Check bahan promosi page