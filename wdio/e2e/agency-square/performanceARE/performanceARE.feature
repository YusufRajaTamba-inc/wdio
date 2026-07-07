@ProjectKey-BA
Feature: Leads Tracker

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3464
    Scenario: Check Performance ARE
        When I Navigate to Performa Menu
        Then I Navigate to page Bulan Ini
        Then I Check data Performa
        Then I Navigate to Histori

