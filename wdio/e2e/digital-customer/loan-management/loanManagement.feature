@ProjectKey-DM
Feature: Loan Management BFI Finance Apps

    @DM-T568
    Scenario: Guest access tagihan tab
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "Tagihan"
        And guest user access tagihan
        And I tap "Masuk/ Daftar"
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I tap "Tagihan"
        Then loan management displayed tagihan list

    @DM-T668
    Scenario: Guest access agreement page
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "Pinjaman" in home page
        And I tap "Kontrak"
        And guest user access kontrak
        And I tap "Masuk/ Daftar"
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I tap "Pinjaman" in home page
        And I tap "Kontrak"
        Then loan management displayed contract list
