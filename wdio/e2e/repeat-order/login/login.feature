Feature: Login

    Scenario: Login with valid credentials
        Given I open the RO app
        When I input the username and password CRE
        Then I should see the RO app
