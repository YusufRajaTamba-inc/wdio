@ProjectKey-DM
Feature: Identity Information Detail

    Background:
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        When I fill personal information form as "REGISTERED" user to apply "2W"
        And I fill vehicle information form "2W"
        And I fill loan information form
        And I fill work and financial information form
        And I fill family information form with marriage status "Menikah"

    @DM-T410
    Scenario: Click retake Customer KTP Photo
        When I click retake KTP photo
        Then Page header "Ambil Foto KTP Pemohon" should show
        And Page should have content: "Pastikan semua tulisan terbaca dengan jelas."

    @DM-T429
    Scenario: Input invalid customer ID number
        Given I click capture KTP photo
        When I input ID number on identity information form with: "1234567890123456"
        Then Page should display error message: "NIK tidak valid"

    @DM-T423
    Scenario: Input invalid customer full name
        Given I click capture KTP photo
        When I input full name on identity information form with: "AL!"
        Then Page should display error message: "Nama Lengkap tidak valid"

    @DM-T424
    Scenario: Input invalid birth place
        Given I click capture KTP photo
        When I input ID number on identity information form with: "1212121212121212"
        And I input full name on identity information form with: "ALI"
        And I input birth place on identity information form with: "J@karta"
        Then Page should display error message: "Tempat Lahir tidak valid"

    @DM-T432
    Scenario: Input different birthdate data on identity information form than personal information
        Given I click capture KTP photo
        When I select birth date on identity information form with: "12-12-1966"
        Then Page should have content: "Terdapat perbedaan tanggal lahir antara data input dan KTP, Hal ini akan memengaruhi pinjaman Anda."

    @DM-T429
    Scenario: Input invalid address on identity information form
        Given I click capture KTP photo
        When I input ID number on identity information form with: "1212121212121212"
        And I input full name on identity information form with: "ALI"
        And I input birth place on identity information form with: "Jakarta"
        And I select birth date on identity information form with: "12-12-1966"
        And I input address on identity information form with: "BFI Tower @ BSD"
        Then Page should display error message: "Alamat Lengkap tidak valid"

    @DM-T700
    Scenario: Select blacklist address on identity information form
        Given I click capture KTP photo
        When I input ID number on identity information form with: "1212121212121212"
        And I input full name on identity information form with: "ALI"
        And I input birth place on identity information form with: "Jakarta"
        And I select birth date on identity information form with: "12-12-1966"
        And I input address on identity information form with: "BFI Tower BSD 1"
        And I search and select address on identity information form with: "Air Kering"
        Then Page should not have content: "Alamat Belum Didukung"

    @DM-T414
    Scenario: Click retake customer selfie photo
        Given I fill ktp verification form extracted from OCR
        When I click retake selfie photo
        Then Page header "Ambil Foto Wajah" should show
        And Page should have content: "Pastikan wajah terlihat jelas dengan pencahayaan yang cukup dan tidak terhalang bayangan."

    @DM-T439
    Scenario: Click retake spouse ID number photo
        Given I fill ktp verification form extracted from OCR
        And I fill selfie verification form
        When I click retake spouse ID number photo
        Then Page header "Ambil Foto KTP Pasangan" should show
        And Page should have content: "Pastikan semua tulisan terbaca dengan jelas."

    @DM-T701
    Scenario: Input exactly same NIK with customer
        Given I fill ktp verification form extracted from OCR
        And I fill selfie verification form
        And I click capture spouse ID number photo
        When I input ID number on identity information form with: "1671063112870035"
        Then Page should display error message: "NIK sudah digunakan"

    @DM-T442
    Scenario: Input invalid spouse NIK
        Given I fill ktp verification form extracted from OCR
        And I fill selfie verification form
        And I click capture spouse ID number photo
        When I input ID number on identity information form with: "1234567890123456"
        Then Page should display error message: "NIK tidak valid"

    @DM-T444
    Scenario: Input invalid spouse full name
        Given I fill ktp verification form extracted from OCR
        And I fill selfie verification form
        And I click capture spouse ID number photo
        When I input full name on identity information form with: "AL!"
        Then Page should display error message: "Nama Lengkap tidak valid"

    @DM-T450
    Scenario: Input invalid spouse birth place
        Given I fill ktp verification form extracted from OCR
        And I fill selfie verification form
        And I click capture spouse ID number photo
        When I input ID number on identity information form with: "1212121212121212"
        And I input full name on identity information form with: "ALI"
        And I input birth place on identity information form with: "J@karta"
        Then Page should display error message: "Tempat Lahir tidak valid"
