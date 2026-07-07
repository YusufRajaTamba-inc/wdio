@ProjectKey-BAE
Feature: Maintain Activity 

    @BAE-T1036
    Scenario: As An PBF Agent I Want to Submit Rating Maintain Activity
        Given Agent open the app
        When Agent input the phone number "pbfAgentRating"
        And Agent input the OTP
        Then Agent should see lounge page
        Then Agent should be able to see pop up beri rating and submit the rating

