@ProjectKey-DM
Feature: 4W Loan Submission Draft as Signed User

    @DM-T714
    Scenario: Login user draft loan list 4W on home page
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "WA" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        And I choose "Mobil" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        Then Simulation loan amount should show "127300000" with tenor "12"
        When I tap "Mulai Pengajuan"
        And I tap ajukan pinjaman button draft
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show
