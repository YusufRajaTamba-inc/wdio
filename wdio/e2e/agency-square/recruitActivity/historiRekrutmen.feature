@ProjectKey-BA
Feature: Recruitmen Activity

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3452
    Scenario: Check Histori List
        When I tap histori menu bar
        Then I will filter on 3 month before
        Then I check hisrtori list of agent from response API
