Feature: Loan Information 4W Detail Feature

    Background:
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Mobil" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        When I fill personal information form as "REGISTERED" user to apply "4W"
        And I fill vehicle information form "4W"

    @DM-T1101
    Scenario: Display maximum and minimum loan amount validation for 4W
        When I input loan amount with: "9999999"
        Then Page should display hint error message: "Minimal Rp10.000.000" 
        And I input loan amount with: "10000000000"
        And Page should display hint error message: "Dana yang Diajukan Melebihi Batas"

    @DM-T1102
    Scenario: Update vehicle 4W on loan information form
        When I tap update vehicle button
        And I fill brand "HONDA"
        And I fill model "ALL NEW BRIO"
        And I fill variant "RS 1.2 AT"
        And I select year "2024"
        And I tap "Lanjut" button
        Then Page should have content: "HONDA ALL NEW BRIO RS 1.2 AT"

    @DM-T1103
    Scenario: Display error message for invalid license plate number 4W
        Given I select vehicle information with valid data
        When I input license plate number with: "RI 123"
        Then Page should display error message: "No. Plat Kendaraan tidak valid"
    