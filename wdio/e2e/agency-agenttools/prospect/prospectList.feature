@ProjectKey-BAE
Feature: Prospect Page Apps

    @BAE-T1018
    Scenario: As An Agent I Want To Use Filter in Prospect Page by Group Status 
       Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page
        When Agent navigate to list prospect page
        And Agent navigate to filter chips options
        And Agent filter status Pengajuan Agent
        And Agent filter status Pengajuan Konsumen
        And Agent filter status Survei
        And Agent filter status Persetujuan
        And Agent filter status Pencairan
        And Agent filter status Ditolak
        And Agent filter status Lainnya
        Then Agent filter by range date

    @BAE-T1033
    Scenario: As An Agent I Want To Use Filter in Prospect Page by Urutkan Berdasarkan
        Given Agent open the app
        When Agent input the phone number "phone4w"
        And Agent input the OTP
        Then Agent should see lounge page
        When Agent navigate to list prospect page
        And Agent navigate to filter chips options
        Then Agent filter semua combine with list order by terbaru
        Then Agent filter semua combine with list order by terlama
        Then Agent filter pengajuan agent combine with list order by segera kedaluwarsa



