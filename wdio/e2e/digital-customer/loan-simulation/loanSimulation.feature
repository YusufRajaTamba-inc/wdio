@ProjectKey-DM
Feature: Loan Simulation

    @DM-T114
    Scenario: Loan Simulation 4W
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "WA" and fill the OTP
        And I tap KYC later on kyc pop up
        When I tap "BPKB Mobil" in home page
        And I tap hitung pinjaman button for "4W"
        And I tap choose asset
        And I fill domicile address
        And I fill vehicle information form
        And I fill loan simulation with tenor "36" month and loan amount "80000000"
        Then Inputed field should correct

    @DM-T115
    Scenario: Loan Simulation 2W
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill vehicle information form
        And I fill loan simulation with tenor "18" month and loan amount "12000000"
        Then Inputed field should correct

    @DM-T618
    Scenario: Display maximum and minimum loan amount validation for 2w
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill vehicle information form
        And I fill loan simulation with tenor "18" month and loan amount "100000"
        Then Page should display hint error message: "Minimal Rp1.000.000" 
        And I fill loan simulation with tenor "18" month and loan amount "100000000"
        And Page should display hint error message: "Dana yang Diajukan Melebihi Batas"

    @DM-T676
    Scenario: Display maximum and minimum loan amount validation for 4w
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Mobil" in home page
        And I tap hitung pinjaman button for "4W"
        And I tap choose asset
        And I fill domicile address
        And I fill vehicle information form
        And I fill loan simulation with tenor "18" month and loan amount "9000000"
        Then Page should display hint error message: "Minimal Rp10.000.000" 
        And I fill loan simulation with tenor "18" month and loan amount "900000000"
        And Page should display hint error message: "Dana yang Diajukan Melebihi Batas"

    @DM-T1096
    Scenario: Display pop up blacklist area on simulation 4W at loan simulation page
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "WA" and fill the OTP
        And I tap KYC later on kyc pop up
        When I tap "BPKB Mobil" in home page
        And I tap hitung pinjaman button for "4W"
        And I tap choose asset
        And I fill domicile address "Air Kering"
        Then Page should display error message: "Alamat Belum Didukung"
        And Page should display error message: "Maaf, lokasi yang Anda pilih saat ini berada di luar jangkauan pembiayaan BFI Finance"

    @DM-T1097
    Scenario: Display pop up blacklist area on simulation 2W at loan simulation page
        Given I open the Customer App
        When I sign in with phone number "existing"
        And I choose "WA" and fill the OTP
        And I tap KYC later on kyc pop up
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "4W"
        And I tap choose asset
        And I fill domicile address "Air Kering"
        Then Page should display error message: "Alamat Belum Didukung"
        And Page should display error message: "Maaf, lokasi yang Anda pilih saat ini berada di luar jangkauan pembiayaan BFI Finance"

    @DM-T677
    Scenario: Integrate data to loan submission 2W from simulation page
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill vehicle information form
        And I fill loan simulation with tenor "18" month and loan amount "12000000"
        When I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I fill personal information form as "SIMULATION" user to apply "2W"
        Then Vehicle information form displayed with tenor "18" month and loan amount "12000000"

    @DM-T678
    Scenario: Integrate data to loan submission 4W from simulation page
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Mobil" in home page
        And I tap hitung pinjaman button for "4W"
        And I tap choose asset
        And I fill domicile address
        And I fill vehicle information form
        And I fill loan simulation with tenor "36" month and loan amount "50000000"
        When I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I fill personal information form as "SIMULATION" user to apply "4W"
        Then Vehicle information form displayed with tenor "36" month and loan amount "50000000"
