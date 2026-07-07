@ProjectKey-DM
Feature: 2W Loan Submission Draft as Signed User

    @DM-T702
    Scenario: Save draft on 2W personal information
        Given I open the Customer App
        When I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I accept term and condition for apply loan
        And I fill personal information form as "REGISTERED" user to apply "2W"
        And I tap header back button
        And I tap header back button
        And I tap keluar dari pengajuan
        And I tap ajukan pinjaman button draft
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show

    @DM-T762
    Scenario: Login User Create New Draft Loan List 2W on Home
        Given I open the Customer App
        When I sign in with phone number "minimum"
        And I choose "SMS" and fill the OTP
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button draft
        And I accept term and condition for apply loan
        Then Page should have content: "Informasi Pribadi"
        And I fill personal information form as "REGISTERED" user to apply "2W"

