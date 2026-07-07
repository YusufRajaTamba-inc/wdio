@ProjectKey-BAE
Feature: Agency News on Lounge Apps

    @BAE-T1019
    Scenario: As An Agent I Want to See Agency News Section on Lounge
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page
        And Agent should be able to see Agency News Section 

