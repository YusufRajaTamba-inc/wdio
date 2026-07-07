@ProjectKey-DM
Feature: Guest access loan tracking BFI Finance Apps

    @DM-T460
    Scenario: Guest User access loan tracking tab
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "Pengajuan"
        And guest user access loan tracking
        And I tap "Masuk/ Daftar" button
        Then Page header "Masuk atau Daftar" should show

    @DM-T690
    Scenario: Guest User access loan tracking page
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "Pinjaman" in home page
        Then guest user access loan tracking
        When I tap "Masuk/ Daftar"
        Then Page header "Masuk atau Daftar" should show

    @DM-T557
    Scenario: Guest access loan list page
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "Pinjaman" in home page
        And guest user access loan tracking
        And I tap "Masuk/ Daftar"
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        Then Page should have content: "Belum Ada Pengajuan"

    @DM-T470
    Scenario: Guest Access Loan Tracking - Menu Tab
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "Pengajuan"
        And guest user access loan tracking
        And I tap "Ajukan Sekarang"
        Then Page header "Jaminan BPKB" should show