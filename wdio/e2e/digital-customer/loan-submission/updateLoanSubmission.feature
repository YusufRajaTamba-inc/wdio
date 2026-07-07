@ProjectKey-DM
Feature: Update Loan Information 2W

    @DM-T631
    Scenario: Edit Loan Submission Personal Information
          Given I open the Customer App
          And I choose as GUEST user
          When I tap "BPKB Motor" in home page
          And I tap ajukan pinjaman button
          And I should see login popup displayed
          And I sign in with phone number "random2W"
          And I choose "SMS" and fill the OTP
          And I tap KYC later on kyc pop up
          And I accept term and condition for apply loan
          When I fill personal information form as "REGISTERED" user to apply "2W"
          And I fill vehicle information form "2W"
          And I fill loan information form
          And I fill work and financial information form
          And I fill family information form with marriage status "Menikah"
          And I fill KTP identity verification form
          And I fill selfie verification form
          And I fill spouse KTP verification form
          And I submit the verification form
          When I click edit button on section "Informasi Pribadi"
          And Page header "Informasi Pribadi" should show
          And I update personal information form
          And I click save button
          Then Data "Informasi Pribadi" should be updated in Review Page

    @DM-T632
    Scenario: Edit Loan Submission Job and Financial Information
          Given I open the Customer App
          And I choose as GUEST user
          When I tap "BPKB Motor" in home page
          And I tap ajukan pinjaman button
          And I should see login popup displayed
          And I sign in with phone number "random2W"
          And I choose "SMS" and fill the OTP
          And I tap KYC later on kyc pop up
          And I accept term and condition for apply loan
          When I fill personal information form as "REGISTERED" user to apply "2W"
          And I fill vehicle information form "2W"
          And I fill loan information form
          And I fill work and financial information form
          And I fill family information form with marriage status "Menikah"
          And I fill KTP identity verification form
          And I fill selfie verification form
          And I fill spouse KTP verification form
          And I submit the verification form
          When I click edit button on section "Pekerjaan & Finansial"
          And Page header "Pekerjaan & Finansial" should show
          And I update occupation and financial information form
          And I click save button
          Then Data "Pekerjaan & Finansial" should be updated in Review Page
