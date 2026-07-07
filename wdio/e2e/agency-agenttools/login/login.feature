@ProjectKey-BAE
Feature: Login Apps

    @BAE-T969
    Scenario: As agent want to Login Genfi Apps
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page
