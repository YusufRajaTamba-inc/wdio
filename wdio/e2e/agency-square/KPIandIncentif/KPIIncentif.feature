@ProjectKey-BA
Feature: KPI Incentif Feature

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app

    @BA-T3472
    Scenario: get KPI Insentif
        When I Navigate to KPI & Insetif Menu
        Then I Check Warning Information
        Then I Check data KPI and Insentif
