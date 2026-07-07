@ProjectKey-BA
Feature: Recruitmen Activity

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
        
    @BA-T3456
    Scenario: Check Area Potensial
        When I tap areaPotensial menu bar
        Then I Check areaPotensial UI from response API
        Then I Navigate to Detail Area Potensial
