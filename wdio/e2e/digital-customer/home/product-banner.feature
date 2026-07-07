@ProjectKey-DM
Feature: Product Banner Section

    @DM-T155
    Scenario: Select product banner 4W
        Given I open the Customer App
        And I choose as GUEST user
        When I want to click "Ajukan Sekarang" from information banner "Jaminkan BPKB Mobil"
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number
        And I choose "SMS" and fill the OTP
        Then I should be able to redirect to apply loan form

    @DM-T155
    Scenario: Select product banner 2W
        Given I open the Customer App
        And I choose as GUEST user
        When I want to click "Hitung Pinjaman" from information banner "Jaminkan BPKB Motor"
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number
        And I choose "SMS" and fill the OTP
        Then I should be able to redirect to apply loan form

    @DM-T155
    Scenario: Select product banner PBF
        Given I open the Customer App
        And I choose as GUEST user
        And I want to click "Ajukan Sekarang" from information banner "Jaminkan Sertifikat Rumah"
        And I tap ajukan pinjaman button
        Then Webview should contain "Form Pengajuan Pinjaman Jaminan Sertifikat Rumah"