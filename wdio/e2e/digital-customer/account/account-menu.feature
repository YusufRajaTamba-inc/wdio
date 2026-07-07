@ProjectKey-DM
Feature: Account Menu

    @DM-T118
    Scenario: As an user I want to view account status information on account menu
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Akun" in home page
        And Page header "Masuk/ Daftar untuk Nikmati Semua layanan" should show
        And I tap "Masuk/ Daftar" button
        And I sign in with phone number
        And I choose "WA" and fill the OTP
        Then Account information displayed with valid phone number and name

    @DM-T150
    Scenario: As an user I want to view terms and conditions, privacy policy, and about BFI
        Given I open the Customer App
        When I sign in with phone number
        And I choose "SMS" and fill the OTP
        And I tap "Akun" in home page
        And I tap "Syarat & Ketentuan"
        Then Page header "Syarat & Ketentuan" should show
        And Page should have content: "mengatur akses dan pemakaian Pengguna"
        And I tap back button on "Syarat & Ketentuan" page
        When I tap "Kebijakan Privasi"
        Then Page header "Kebijakan Privasi" should show
        And Page should have content: "melindungi dan menghormati privasi"
        And I tap back button on "Kebijakan Privasi" page
        When I tap "Tentang BFI Finance"
        Then Page header "Tentang BFI Finance" should show
        And Page should have content: "Aplikasi BFI Mobile dari BFI Finance!"

    @DM-T151
    Scenario: As an user I want to logout from BFI Finance Apps
        Given I open the Customer App
        When I sign in with phone number
        And I choose "SMS" and fill the OTP
        And I tap "Akun" in home page
        And Account information displayed with valid phone number and name
        And I tap "Keluar" button
        And Logout bottomsheet displayed
        And I tap "Keluar" button
        Then I should see logout popup displayed
        And I should be back to home page
        And I tap "Akun" in home page
        And Page header "Masuk/ Daftar untuk Nikmati Semua layanan" should show
