@ProjectKey-BA
Feature: Agent Performance

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T393
    Scenario: Check Agent Performance
        When I Navigate my Agent
        Then I check data list agent
        Then I Check Filter data agent List
        Then I Check Detail Agent
        Then I Check Performa Agent
