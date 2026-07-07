@ProjectKey-BAE
Feature: Pop Up Kelengkapan Akun Agent General and Agent PBF


    @BAE-T1020
    Scenario: As An Agent I Want Validate Mandatory Field on Kelengkapan Pop Up Flow
        Given Agent open the app
        When Agent input the phone number "uncompletedAccount" 
        #Don't resolve the pop up kelengkapan on this account 
        And Agent input the OTP
        Then Agent should see lounge page
        When Agent can see pop up kelengkapan akun
        Then Agent should be able to validate mandatory field in ubah informasi pribadi page

    @BAE-T1034
    Scenario: As An Agent PBF I Want Validate Kelengkapan Pop Up Flow is Redirect to Ubah Informasi Pribadi Form
        Given Agent open the app
        When Agent input the phone number "unclompletedPbf" 
        #Don't resolve the pop up kelengkapan on this account 
        And Agent input the OTP
        Then Agent should see lounge page
        When Agent can see pop up kelengkapan akun
        Then Agent should be able to see ubah informasi pribadi form
