@ProjectKey-BA
Feature: Login

    @BA-T3905
    Scenario: Login with valid credentials
        Given I open the app
        When I input the username and password
        Then I should see the app
