@ProjectKey-BA
Feature: Direct Report Schedule

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3429
    Scenario: Create Direct Schedule Meeting
        When I navigate to direct report schedule form
        When I set status to "Ya" and type to "Meeting"
        Then I complete create direct schedule
    @BA-T3430
    Scenario: Create Direct Schedule Call
        When I navigate to direct report schedule form
        When I set status to "Ya" and type to "Call"
        Then I complete create direct schedule
    @BA-T3431
    Scenario: Create Direct Schedule "Tidak"
        When I navigate to direct report schedule form
        When I set status to "Tidak" and type to ""
        Then I complete create direct schedule
        