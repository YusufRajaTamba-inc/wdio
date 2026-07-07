Feature: Loan 2W Information Detail Feature

    Background:
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        When I fill personal information form as "REGISTERED" user to apply "2W"
        And I fill vehicle information form "2W"

    @DM-T1098
    Scenario: Display maximum and minimum loan amount validation for 2W
        When I input loan amount with: "999999"
        Then Page should display hint error message: "Minimal Rp1.000.000" 
        And I input loan amount with: "10000000000"
        And Page should display hint error message: "Dana yang Diajukan Melebihi Batas"

    @DM-T1099
    Scenario: Update vehicle 2W on loan information form
        When I tap update vehicle button
        And I fill brand "HONDA"
        And I fill model "BEAT"
        And I fill variant "STREET ESP"
        And I select year "2024"
        And I tap "Lanjut" button
        Then Page should have content: "HONDA BEAT STREET ESP 2024"

    @DM-T1100
    Scenario: Display error message for invalid license plate number 2W
        Given I select vehicle information with valid data
        When I input license plate number with: "RI 123"
        Then Page should display error message: "No. Plat Kendaraan tidak valid"

    