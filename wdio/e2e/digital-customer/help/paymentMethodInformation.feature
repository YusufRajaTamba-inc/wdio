@ProjectKey-DM
Feature: Help Menu

    @DM-T740
    Scenario: As an user I want to view "Informasi Cara Pembayaran" Bank
        Given I open the Customer App
        When I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Informasi Cara Pembayaran"
        Then Page should have content: "Pilih cara pembayaran angsuran Anda"
        And Page should display Payment Method list "Bank"

    @DM-T741
    Scenario: As an user I want to view "Informasi Cara Pembayaran" Merchant
        Given I open the Customer App
        When I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Informasi Cara Pembayaran"
        Then Page should have content: "Pilih cara pembayaran angsuran Anda"
        And Page should display Payment Method list "Merchant"

    @DM-T739
    Scenario: As an user I want to view details "Informasi Cara Pembayaran" Bank
        Given I open the Customer App
        When I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Informasi Cara Pembayaran"
        Then Page should have content: "Pilih cara pembayaran angsuran Anda"
        And I tap Spesific Payment Method "BCA"
        And Page should display details Payment Method spesific "BCA"

    @DM-T742
    Scenario: As an user I want to view details "Informasi Cara Pembayaran" Merchant
        Given I open the Customer App
        When I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Informasi Cara Pembayaran"
        Then Page should have content: "Pilih cara pembayaran angsuran Anda"
        And I tap Spesific Payment Method "Alfamart"
        And Page should display details Payment Method spesific "Alfamart"
