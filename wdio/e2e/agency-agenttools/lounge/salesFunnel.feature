@ProjectKey-BAE
Feature: Agent Sales Funnel

    Background: 
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP


    @BAE-T1514
    Scenario: As An Agent I Want to See Sales Funnel in Lounge Page
        When Agent should see lounge page
        And Agent Validate Sales Funnel in lounge page