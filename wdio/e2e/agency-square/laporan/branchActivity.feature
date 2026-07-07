@ProjectKey-BA
Feature: Maintain Report List

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3930
    Scenario: Check Branch Activity
        When I Navigate Branch Activity page
        Then I click penilaian page
        Then I Validate data penilaian
        Then I Click Join Visit page

