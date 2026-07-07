@ProjectKey-BAE
Feature: Resend Link 

@BAE-T1515
    Scenario: As An Agent I Want To Use Resend Link Button 
        # Given Agent create all step lead submission using API
        And Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page
        When Agent navigate to list prospect page
        Then Agent can resend link on prospect page
