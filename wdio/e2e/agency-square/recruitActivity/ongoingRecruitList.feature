@ProjectKey-BA
Feature: Recruitmen Activity

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3442
    Scenario: Check ongoing list
        When I tap ongoing menu bar
        Then I check search agent on list
        Then I check list of agent from response API
