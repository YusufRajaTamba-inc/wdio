@ProjectKey-DM
Feature: Help Menu

    @DM-T217
    Scenario: As an user I want to view FAQ
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Bantuan" in home page
        And I see more FAQ
        And I search FAQ with keyword "Mobil"
        Then FAQ related "Mobil" should show in search list
        And I tap "Whatsapp Kami"
        And Contact us pop up should be displayed
        And I tap "Whatsapp"
        Then Should open Whatsapp or Application Store

    @DM-T152
    Scenario: As an user I want to know product information
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Informasi Produk Pinjaman"
        And I tap "Telepon"
        Then Should open Phone Call
        And I want to relaunch Customer App
        And I tap "Bantuan" in home page
        And I tap "Informasi Produk Pinjaman"
        And I tap "Whatsapp"
        Then Should open Whatsapp or Application Store

    @DM-T153
    Scenario: As an user I want to share my suggestion and complaint use whatsapp
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Saran dan Keluhan"
        And I tap "Whatsapp"
        Then Should open Whatsapp or Application Store

    @DM-T635
    Scenario: As an user I want to share my suggestion and complaint use telepon
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Saran dan Keluhan"
        And I tap "Telepon"
        Then Should open Phone Call

    @DM-T636
    Scenario: As an user I want to share my suggestion and complaint use email
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Saran dan Keluhan"
        And I tap "Email"
        Then Should open Email

    @DM-T154
    Scenario: As an user I want to use contact us on apps
        Given I open the Customer App
        And I choose as GUEST user
        And I tap "Bantuan" in home page
        And I tap "Whatsapp"
        Then Should open Whatsapp or Application Store
        And I want to relaunch Customer App
        And I tap "Bantuan" in home page
        And I tap "Cabang"
        And I search branch location at "CIKARANG"
        Then Branch location "CIKARANG" should show in search list
        And I want to relaunch Customer App
        And I tap "Bantuan" in home page
        And I tap "Telepon"
        Then Should open Phone Call
