@ProjectKey-DM
Feature: 4W Loan Submission Draft as Signed User

    @DM-T764
    Scenario: Save draft on 4W personal information
        Given I open the Customer App
        When I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I tap "BPKB Mobil" in home page
        And I tap ajukan pinjaman button
        And I accept term and condition for apply loan
        And I fill personal information form as "REGISTERED" user to apply "4W"
        And I tap header back button
        And I tap header back button
        And I tap keluar dari pengajuan
        And I tap ajukan pinjaman button draft
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show

    @DM-T763
    Scenario: Login User Create New Draft Loan List 4W on Home
        Given I open the Customer App
        And I sign in with phone number "8331111933"
        And I choose "SMS" and fill the OTP
        And I tap "BPKB Mobil" in home page
        When I tap ajukan pinjaman button
        And Page should have content: "Draf Pengajuan Tersedia"
        And I tap "Tidak, Buat Baru" button
        And I accept term and condition for apply loan
        Then Page should have content: "Informasi Pribadi"
        And I fill personal information form as "LOGGED IN" user to apply "4W"
