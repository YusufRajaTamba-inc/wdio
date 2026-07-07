@ProjectKey-DM
Feature: User access in-progress loan tracking detail BFI Finance Apps

    Background:
        Given I open the Customer App
        When I sign in with phone number "loanTracking"
        And I choose "SMS" and fill the OTP
        And I skip profile preference pop up
        And I tap KYC later on kyc pop up
        And I tap "Pengajuan"

    @DM-T746
    Scenario: User access loan tracking detail on submission tab
        When I tap a loan on submission tab
        Then Page header "Detail Pengajuan" should show
        And Page should have content: "Pengajuan Diterima"

    @DM-T558
    Scenario: User access loan tracking detail status Submission Success
        When I tap "Pinjaman" in home page
        And I tap loan item with status: "Pengajuan Diterima" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Submission Success"

    @DM-T696
    Scenario: User access loan tracking detail status Data Validation
        When I tap "Pinjaman" in home page
        And I tap loan item with status: "Dalam Proses Validasi" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Data Validation"

    @DM-T559
    Scenario: User access loan tracking detail status Approved
        When I tap "Pinjaman" in home page
        And I tap loan item with status: "Disetujui" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Approved"

    @DM-T560
    Scenario: User access loan tracking detail status Go Live
        When I tap "Pinjaman" in home page
        And I tap loan item with status: "Pencairan Dana" on submission page
        Then Page header "Detail Pengajuan" should show
        And page should display loan tracking detail: "Go Live"

    @DM-T565
    Scenario: User tap contact us on loan tracking detail page
        When I tap a loan on submission tab
        And I tap "Hubungi kami di sini"
        Then Contact us pop up should be displayed