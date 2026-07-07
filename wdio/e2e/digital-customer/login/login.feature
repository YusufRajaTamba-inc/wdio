@ProjectKey-DM
Feature: Login to BFI Finance Apps

    @DM-T292
    Scenario: User Success login to BFI
        Given I open the Customer App
        When I sign in with phone number
        And I choose "SMS" and fill the OTP
        And I tap "Akun" in home page
        Then Account information displayed with valid phone number and name

    @DM-T743
    Scenario: User Success login with minimum digits phone number to BFI Mobile
        Given I open the Customer App
        When I sign in with phone number "minimum"
        And I choose "SMS" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        And I tap "Akun" in home page
        Then Account information displayed with "minimum" phone number

    @DM-T744
    Scenario: User Success login with maximum digits phone number to BFI Mobile
        Given I open the Customer App
        When I sign in with phone number "maximum"
        And I choose "SMS" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        And I tap "Akun" in home page
        Then Account information displayed with "maximum" phone number

    @DM-T627
    Scenario: User login using invalid phone number should see error message
        Given I open the Customer App
        When I sign in with phone number "8123456"
        Then Page should display error message "No. Handphone minimal 10 karakter"
        And I tap clear phone number button
        And Page should display hint error message "No. Handphone harus diisi"

    @DM-T628
    Scenario: User login with invalid OTP should see error message
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "SMS" and fill the OTP with "9999"
        Then Page should display hint error message: "Kode OTP tidak valid"

    @DM-T629
    Scenario: User change phone number on login page
        Given I open the Customer App
        When I sign in with phone number "83991274884"
        And I choose "SMS" and fill the OTP with "9999"
        And Page header "Verifikasi" should show
        And I tap back button on "Verifikasi" page
        And I tap back button on "Masuk atau Daftar" page
        And I tap ", Masuk/ Daftar" button
        And I sign in with phone number "82200019333"
        And I select "SMS" button
        Then Page should have content: "822-0001-9333"

    @DM-T630
    Scenario: User success to resend OTP and login with new otp
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I select "SMS" button
        And I tap "Kirim Ulang" button
        Then Page should display hint message: "Anda dapat mengirim ulang"
    
    @DM-T1174
    Scenario: User Success login to BFI with send OTP via Whatsapp
        Given I open the Customer App
        When I sign in with phone number
        And I choose "WA" and fill the OTP
        And I tap "Akun" in home page
        Then Account information displayed with valid phone number and name

    @DM-T1175
    Scenario: User Success login to BFI with send OTP via SMS
        Given I open the Customer App
        When I sign in with phone number
        And I choose "SMS" and fill the OTP
        And I tap "Akun" in home page
        Then Account information displayed with valid phone number and name