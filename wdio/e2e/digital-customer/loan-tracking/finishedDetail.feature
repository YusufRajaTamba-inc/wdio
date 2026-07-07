@ProjectKey-DM
Feature: User access finished loan tracking detail BFI Finance Apps

    Background:
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "SMS" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        And I tap "Pinjaman" in home page
        And I tap "Selesai"

    @DM-T561
    Scenario: User access loan tracking detail status Disbursed
        When I tap loan item with status: "Dana Berhasil Dicairkan" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Disbursed"

    @DM-T564
    Scenario: User access loan tracking detail status Expired
        When I tap loan item with status: "Kedaluwarsa" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Expired"

    @DM-T563
    Scenario: User access loan tracking detail status Cancel
        When I tap loan item with status: "Dibatalkan" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Cancel"

    @DM-T562
    Scenario: User access loan tracking detail status Rejected
        When I tap loan item with status: "Ditolak" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Rejected"

    @DM-T566
    Scenario: User reapply loan on expired loan
        When I tap loan item with status: "Kedaluwarsa" on submission page
        And I tap ajukan ulang button
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show

    @DM-T747
    Scenario: User reapply loan on cancel loan
        When I tap loan item with status: "Dibatalkan" on submission page
        And I tap ajukan ulang button
        And I accept term and condition for apply loan
        Then Page header "Form Pengajuan" should show

