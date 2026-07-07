@ProjectKey-DM
Feature: Promo Banner Section

    Background:
        Given I open the Customer App
        And I choose as GUEST user
        And I want to choose see more promo

    @DM-T149
    Scenario: View promo detail 4W
        And I choose promo "Cashback Juni Ceria - Pembiayaan Jaminan BPKB Mobil" in promo detail page
        And I tap "Mulai Pengajuan"
        Then Page header "Jaminan BPKB Mobil" should show

    @DM-T149
    Scenario: View promo detail 2W
        And I choose banner promo "Cashback Juni Ceria - Pembiayaan Jaminan BPKB Motor" in home page
        And I tap "Mulai Pengajuan"
        Then Page header "Jaminan BPKB Motor" should show

    # @DM-T149
    # Scenario: View promo detail PBF
    #     And I choose banner promo "Pinjaman Dana Tunai Jaminan Sertifikat Rumah - Paket Xtra" in home page
    #     And I tap "Mulai Pengajuan"
    #     Then Page header "Jaminan Sertifikat Rumah" should show
