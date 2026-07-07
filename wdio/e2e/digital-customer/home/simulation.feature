@ProjectKey-DM
Feature: Home Simulation Calculator

    @DM-T117
    Scenario: Guest do simulation car asset 4W on home page
        Given I open the Customer App
        And I choose as GUEST user
        When I choose "Mobil" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        Then Simulation loan amount should show "127300000" with tenor "12"

    @DM-T548
    Scenario: Guest do simulation motorcycle asset 2W on home page
        Given I open the Customer App
        And I choose as GUEST user
        When I choose "Motor" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        Then Simulation loan amount should show "12800000" with tenor "18"

    @DM-T145
    Scenario: Signed user do simulation car asset 4W on home page
        Given I open the Customer App
        When I sign in with phone number
        And I choose "WA" and fill the OTP
        And I choose "Mobil" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        Then Simulation loan amount should show "127300000" with tenor "12"

    @DM-T580
    Scenario: Signed user do simulation motorcycle asset 2W on home page
        Given I open the Customer App
        When I sign in with phone number
        And I choose "SMS" and fill the OTP
        And I choose "Motor" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        Then Simulation loan amount should show "12800000" with tenor "18"

    @DM-T662
    Scenario: Display pop up blacklist area on simulation 4W at homepage
        Given I open the Customer App
        And I choose as GUEST user
        And I choose "Mobil" in home page simulation section
        When I fill domicile address "Air Kering"
        Then Page should display error message: "Alamat Belum Didukung"
        And Page should display error message: "Maaf, lokasi yang Anda pilih saat ini berada di luar jangkauan pembiayaan BFI Finance"

    @DM-T675
    Scenario: Display pop up blacklist area on simulation 2W at homepage
        Given I open the Customer App
        And I choose as GUEST user
        And I choose "Motor" in home page simulation section
        When I fill domicile address "Air Kering"
        Then Page should display error message: "Alamat Belum Didukung"
        And Page should display error message: "Maaf, lokasi yang Anda pilih saat ini berada di luar jangkauan pembiayaan BFI Finance"

    @DM-T680
    Scenario: Integrate data 4W to loan submission from home page
        Given I open the Customer App
        And I choose as GUEST user
        And I choose "Mobil" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        And Simulation loan amount should show "127300000" with tenor "12"
        When I tap "Mulai Pengajuan"
        And I tap ajukan pinjaman button
        And I tap "Masuk atau Daftar" button
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I accept term and condition for apply loan
        And I fill personal information form as "REGISTERED" user to apply "4W"
        Then Vehicle information form displayed with tenor "12" month and loan amount "127300000"

    @DM-T679
    Scenario: Integrate data 2W to loan submission from home page
        Given I open the Customer App
        And I choose as GUEST user
        And I choose "Motor" in home page simulation section
        And I fill domicile address
        And I fill vehicle information form
        And Simulation loan amount should show "12800000" with tenor "18"
        When I tap "Mulai Pengajuan"
        And I tap ajukan pinjaman button
        And I tap "Masuk atau Daftar" button
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I accept term and condition for apply loan
        And I fill personal information form as "REGISTERED" user to apply "2W"
        Then Vehicle information form displayed with tenor "18" month and loan amount "12800000"

    @DM-T683
    Scenario: Get current address on simulation homepage
        Given I open the Customer App
        And I choose as GUEST user
        When I choose "Mobil" in home page simulation section
        And I select get current location and match address
        Then Page header "Informasi Kendaraan" should show

    @DM-T684
    Scenario: Get current address and not match on simulation homepage
        Given I open the Customer App
        And I choose as GUEST user
        When I choose "Mobil" in home page simulation section
        And I select get current location and not match address
        And I fill domicile address "Silalas"
        Then Page header "Informasi Kendaraan" should show