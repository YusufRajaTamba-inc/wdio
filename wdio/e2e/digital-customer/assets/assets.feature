@ProjectKey-DM
Feature: Select Assets

    @DM-T324
    Scenario: Select not valid brand returns error
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill brand "JAZZ"
        Then Page should display error message "Pencarian Tidak Ditemukan"

    @DM-T326
    Scenario: Select not valid model returns error
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill brand "HONDA"
        And I fill model "JAZZ"
        Then Page should display error message "Pencarian Tidak Ditemukan"

    @DM-T328
    Scenario: Select not valid variant returns error
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill brand "HONDA"
        And I fill model "BEAT"
        And I fill variant "LAMA"
        Then Page should display error message "Pencarian Tidak Ditemukan"

    @DM-T329
    Scenario: Select Valid Asset
        Given I open the Customer App
        And I choose as GUEST user
        When I tap "BPKB Motor" in home page
        And I tap hitung pinjaman button for "2W"
        And I tap choose asset
        And I fill domicile address
        And I fill brand "HONDA"
        And I fill model "BEAT"
        And I fill variant "SPORTY"
        And I select year "2020"
        Then I should see continue button enabled