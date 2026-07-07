@ProjectKey-DM
Feature: Family Information Form

    Background:
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Mobil" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        When I fill personal information form as "REGISTERED" user to apply "4W"
        And I fill vehicle information form
        And I fill loan information form
        And I fill work and financial information form
        
    @DM-T383
    Scenario: Display error maximum dependend number
        Given I select marital status with: "Belum Menikah"
        When I input total dependent number with: "1000"
        Then Page should display error message: "Jumlah Tanggungan Pemohon maksimal 20"

    @DM-T698
    Scenario: Display error same spouse phone number with customer phone number
        Given I select marital status with: "Menikah"
        When I input total dependent number with: "1"
        And I input spouse phone number same with customer phone number
        Then Page should display error message: "No. Handphone ini sudah digunakan"

    @DM-T699
    Scenario: Display error minimum digit spouse phone number
        Given I select marital status with: "Menikah"
        When I input total dependent number with: "1"
        And I input spouse phone number with: "812"
        Then Page should display error message: "No. Handphone Pasangan minimal 10 karakter"

    @DM-T387
    Scenario: Display error invalid spouse phone number
        Given I select marital status with: "Menikah"
        When I input total dependent number with: "1"
        And I input spouse phone number with: "0123000000"
        Then Page should display error message: "No. Handphone Pasangan tidak valid"