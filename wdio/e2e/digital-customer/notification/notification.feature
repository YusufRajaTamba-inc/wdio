@ProjectKey-DM
Feature: Notification

    @DM-T658
    Scenario: As an user I want to see notification icon
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "WA" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        Then Notification icon should be displayed

    @DM-T687
    Scenario: As an user I want to see list inbox
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "WA" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        Then Notification icon should be displayed
        And I tap notification icon
        And Page header "Notifikasi" should show
        And Inbox should display notification list

    @DM-T688
    Scenario: As an user I want to see inbox with empty notification
        Given I open the Customer App
        When I sign in with phone number "random2W"
        And I choose "WA" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        Then Notification icon should be displayed
        And I tap notification icon
        And Page header "Notifikasi" should show
        And Page should have content: "Belum Ada Notifikasi"

    @DM-T735
    Scenario: As an user I want to see no display notification icon
        Given I open the Customer App
        When I choose as GUEST user
        Then Notification icon should not be displayed

    @DM-T689
    Scenario: Inbox List - System failed to Load
        Given I open the Customer App
        When I choose as GUEST user
        Then Notification icon should not be displayed
