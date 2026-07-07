@ProjectKey-BA
Feature: Maintain Schedule

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app

    @BA-T3420
    Scenario: Create Direct Meeting Schedule
        When I navigate to screen schedule list
        Then I can create meeting schedule directly

    @BA-T3421
    Scenario: Create Direct Call Schedule
        When I navigate to screen schedule list
        Then I can create call schedule directly

    @BA-T3418
    Scenario: Create Meeting Schedule from Asssignment
        When I navigate to screen assignment list
        Then I can create meeting schedule

    @BA-T3419
    Scenario: Create Direct Call Schedule from Asssignment
        When I navigate to screen assignment list
        Then I can create call schedule
        