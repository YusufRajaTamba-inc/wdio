@ProjectKey-DM
Feature: Quick Access Menu

  @DM-T148
  Scenario: As user i want to try quick access menu
    Given I open the Customer App
    And I choose as GUEST user
    And I tap "BPKB Mobil" form menu section "Pinjaman Berjaminan"
    Then Page header "Jaminan BPKB Mobil" should show
    And I tap "Ajukan Pinjaman"
    And I want to relaunch Customer App
    And I tap "BPKB Motor" form menu section "Pinjaman Berjaminan"
    Then Page header "Jaminan BPKB Motor" should show
    And I tap "Ajukan Pinjaman"
    And I want to relaunch Customer App
    And I tap "Sertifikat Rumah" form menu section "Pinjaman Berjaminan"
    Then Page header "Jaminan Sertifikat Rumah" should show
    And I tap "Ajukan Pinjaman"
    Then Webview should contain "Form Pengajuan Pinjaman Jaminan Sertifikat Rumah"
    And I want to relaunch Customer App
    And I tap "Multiguna Syariah" form menu section "Pinjaman Berjaminan"
    Then Page header "Multiguna" should show
    And I tap "Ajukan Pinjaman"
    Then Webview should contain "Form Pengajuan My BFI Share"

    # Currently FF for these product is OFF in Production
    
    # And I want to relaunch Customer App
    # And I tap "Mobil Bekas" form menu section "Pembiayaan Syariah"
    # Then Page header "Mobil Bekas" should show
    # And I tap "Ajukan Pinjaman"
    # Then Webview should contain "Form Pengajuan My Cars"
    # And I want to relaunch Customer App
    # And I tap "Umrah" form menu section "Pembiayaan Syariah"
    # Then Page header "Umrah" should show
    # And I tap "Ajukan Pinjaman"
    # And I want to relaunch Customer App
    # And I tap "Beli Barang" form menu section "Pembiayaan Syariah"
    # Then Page header "Beli Barang" should show
    # And I tap "Ajukan Pinjaman"
    # Then Webview should contain "Form Pengajuan My Faedah"
    # And I want to relaunch Customer App
    # And I tap "Beli Jasa" form menu section "Pembiayaan Syariah"
    # Then Page header "Beli Jasa" should show
    # And I tap "Ajukan Pinjaman"
    # Then Webview should contain "Form Pengajuan My Hajat"
    # And I want to relaunch Customer App
    # And I tap "Mobil Bekas" form menu section "Pembelian Kredit"
    # Then Page header "Mobil Bekas" should show
    # And I tap "Ajukan Kredit Sekarang"
    # And I want to relaunch Customer App
    # And I tap "KPR" form menu section "Pembelian Kredit"
    # Then Page header "Kredit Pemilikan Rumah" should show
    # And I tap "Ajukan Pinjaman"
