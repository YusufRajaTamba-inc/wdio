Feature: Loan Submission Validation

    @DM-T549
    Scenario: Loan Submission but Got Duplicate License
        Given Get created "4W" vehicle license number
        Given I open the Customer App
        When I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        When I tap "BPKB Mobil" in home page
        And I tap ajukan pinjaman button
        And I accept term and condition for apply loan
        When I fill personal information form as "REGISTERED" user to apply "4W"
        And I fill vehicle information form
        And I fill loan information form
        And I fill work and financial information form
        And I fill family information form with marriage status "Menikah"
        And I fill KTP identity verification form
        And I fill selfie verification form
        And I fill spouse KTP verification form
        And I submit the verification form
        Then Submitted data should show in Review Page
        And I submit my application
        Then Bottom sheet duplicate vehicle license number should show
        And I tap "Ubah Kendaraan"
        And I revise my vehicle plate number and submit until review page
        Then Submitted data should show in Review Page
        And I submit my application
        And Page should have content: "Verifikasi Berhasil"
        And I tap "Buat PIN" button
        And I tap "1" button to input PIN
        And Page should have content: "Konfirmasi PIN Baru"
        And I tap "1" button to input PIN
        And Page should have content: "PIN Berhasil Dibuat"
        And I tap "Saya Mengerti" button
        And Bottom sheet on process sending application should show