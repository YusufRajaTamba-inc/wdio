@ProjectKey-BA
Feature: Recruitmen Activity

    Background: 
        Given I open the app
        When I input the username and password PBF
        Then I should see the app
        
    @BA-T3415
    Scenario: Create Direct Recruitmen with offline Recruitmen
        When I tap menu Recruitmen
        Then I tap button create new agent recruit
        Then I input data new agent recruit with offline Recruitmen
    
    @BA-T3415
    Scenario: Create Direct Recruitmen with offline Recruitmen with validasi phone number
        When I tap assignment bar
        Then I tap button create new agent recruit
        Then I tap button create new agent recruit with employee phone number

    @BA-T3417
    Scenario: Create Direct Recruitmen with online Recruitmen
        When I tap assignment bar
        Then I tap button create new agent recruit
        Then I input data new agent recruit with online Recruitmen
        