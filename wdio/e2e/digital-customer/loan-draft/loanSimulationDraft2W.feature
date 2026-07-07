@ProjectKey-DM
Feature: 2W Loan Submission Draft as Signed User

    @DM-T713
    Scenario: Login user draft loan list 2W on home page
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "SMS" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        And I choose "Motor" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        Then Simulation loan amount should show "12800000" with tenor "18"
        When I tap "Mulai Pengajuan"
        And I tap ajukan pinjaman button draft
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show