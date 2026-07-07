@ProjectKey-BA
Feature: Agency News Feature

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3930
    Scenario: Check Agency News
        When I Navigate Agency News page
        Then I check updates page
        Then I check bahan promosi page
        Then I check bahan program loyalti page
        Then I check bahan program Materi training page
        

