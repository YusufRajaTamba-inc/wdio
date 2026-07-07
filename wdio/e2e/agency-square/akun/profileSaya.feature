@ProjectKey-BA
Feature: Akun

    Background: 
        Given I open the app
        When I input the username and password
        Then I should see the app
    @BA-T3930
    Scenario: Check Akun Feature
        When I Check Profile data UI from response API
        Then I Check Pusat Bantuan Data
        Then I Check perubahan Istilah
        Then I Check Kamus
        Then I Check Panduan

