@ProjectKey-DM
Feature: Personal Information Detail

    @DM-T418
    Scenario: Dismiss terms and conditions bottom sheet
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I click Terms and Conditions button
        And I dismiss tnc bottom sheet
        Then Tnc bottom sheet should be dismissed

    @DM-T1257
    Scenario: Input Invalid Full name below the minimum character
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        When I input full name with: "AL"
        Then Page should display error message: "Nama Lengkap minimal 3 karakter"

    @DM-T334
    Scenario: Input invalid Full Name on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        When I input full name with: "AL!"
        Then Page should display error message: "Nama Lengkap tidak valid"
        
    @DM-T340
    Scenario: Input invalid Email on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        When I input email with: "invalid"
        Then Page should display error message: "Email tidak valid"

    @DM-T342
    Scenario: Input invalid Address below the minimum character
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        When I input detail address with: "abc"
        Then Page should display error message: "Alamat Lengkap minimal 10 karakter"

    @DM-T1258
    Scenario: Input invalid Address Detail on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        When I input detail address with: "invalid address@"
        Then Page should display error message: "Alamat Lengkap tidak valid"

    @DM-T344
    Scenario: Input invalid RT on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        And I input detail address with: "BFI Tower 1"
        And I input RT with: "0" and RW with: "1"
        Then Page should display error message: "RT tidak valid"

    @DM-T346
    Scenario: Input invalid RW on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        And I input detail address with: "BFI Tower 1"
        And I input RT with: "1" and RW with: "0"
        Then Page should display error message: "RW tidak valid"

    @DM-T348
    Scenario: Input invalid address coverage on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random4W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        And I input detail address with: "BFI Tower 1"
        And I input RT with: "1" and RW with: "1"
        When I search and select address on maps with: "invalid"
        Then Page should display error message: "Pencarian Tidak Ditemukan"
        And Page should display error message: "Kata kunci yang Anda masukkan tidak ditemukan"

    @DM-T1105
    Scenario: Input blacklisted address coverage on Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        And I input detail address with: "BFI Tower 1"
        And I input RT with: "1" and RW with: "1"
        When I search and select address on maps with: "Air kering"
        Then Page should display error message: "Alamat Belum Didukung"
        And Page should display error message: "Maaf, lokasi yang Anda pilih saat ini berada di luar jangkauan pembiayaan BFI Finance"
        
    @DM-T685
    Scenario: Get current location on address coverage Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        And I input detail address with: "BFI Tower 1"
        And I input RT with: "1" and RW with: "1"
        When I select get current location and match address
        And I tap "Lanjut" button
        Then Page header "Informasi Kendaraan" should show

    @DM-T686
    Scenario: Get current location and not match on address coverage Personal Information Form
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "BPKB Motor" in home page
        And I tap ajukan pinjaman button
        And I should see login popup displayed
        And I sign in with phone number "random2W"
        And I choose "SMS" and fill the OTP
        And I tap KYC later on kyc pop up
        And I accept term and condition for apply loan
        And I input full name with: "ALI"
        And I select birth date on birth date field with: ""
        And I select educational on educational field with: "S1 / Sarjana"
        And I input email with: "bfi@test.com"
        And I input detail address with: "BFI Tower 1"
        And I input RT with: "1" and RW with: "1"
        When I select get current location and not match address
        And I search and select address on maps with: "Silalas"
        And I tap "Lanjut" button
        Then Page header "Informasi Kendaraan" should show