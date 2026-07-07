@ProjectKey-BA
Feature: Leads Tracker

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
        
    @BA-T3436
    Scenario: Check Leads Tracker Feature
        When I Navigate to Leads Tracker
        Then I Check leads List
        Then I Check Prospect List
        Then I Check Hasil List
