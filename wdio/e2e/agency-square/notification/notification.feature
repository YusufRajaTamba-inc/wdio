@ProjectKey-BA
Feature: Notification

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3737
    Scenario: Check Notification
        When I Navigate notification page
        Then I Check data end point is available
        Then I Check data is visible
        Then I Click agency filter
        Then I Click Aplikasi filter
        

