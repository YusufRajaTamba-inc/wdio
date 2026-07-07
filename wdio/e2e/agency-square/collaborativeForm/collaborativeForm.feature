@ProjectKey-BA
Feature: Leads Tracker

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
        
    Scenario: Collaborative Form
        When I Navigate Check leads List
        Then I Check data Costumer
        Then I Input informasi kendaraan
        Then I input Pembiayaan
        Then I sumbit leads