@ProjectKey-BA
Feature: Maintain Report List

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3930
    Scenario: Check Maintain Report List
        When I Navigate laporan page
        Then I click button maintain
        Then I Check data is visible
        Then I Click report card

