Feature: View RO Database

    Background: 
        Given I open the RO app
        When I input the username and password CRE
        Then I should see the RO app

    Scenario: View RO Database List
        When I navigate to screen RO Database list
        Then I can view leads list