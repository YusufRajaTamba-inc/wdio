@ProjectKey-BA
Feature: Calculator

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
        
    @BA-T3906
    Scenario: Calculate with valid vehicle
        When I filled with valid vehicle in the form
        Then I can see the result details
