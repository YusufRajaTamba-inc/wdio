@ProjectKey-BAE
Feature: Agent Target Apps

    Background: 
        Given Agent open the app
        When Agent input the phone number "levelingAgent"
        And Agent input the OTP
        Then Agent should see lounge page

    @BAE-T1049
    Scenario: As An Agent I Want to Change Target
        When Agent navigate to target peforma page
        Then Agent set target
