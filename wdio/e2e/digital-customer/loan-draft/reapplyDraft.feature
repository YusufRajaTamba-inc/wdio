@ProjectKey-DM
Feature: Re Apply Loan Submission Draft as Signed User

    @DM-T765
    Scenario: Reapply loan on expired loan
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I tap "Pinjaman" in home page
        And I tap "Selesai"
        When I tap loan item with status: "Kedaluwarsa" on submission page
        And I tap ajukan ulang button
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show
