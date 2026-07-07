@ProjectKey-BAE
Feature: Logout Apps

    @BAE-T1513
    Scenario: As agent want to Logout Genfi Apps
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page
        Then Agent logout from menu home page