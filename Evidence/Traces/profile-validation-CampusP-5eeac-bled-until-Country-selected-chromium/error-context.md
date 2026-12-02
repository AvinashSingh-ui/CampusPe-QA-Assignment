# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile-validation.spec.ts >> CampusPe Profile, Resume Rules, Security & Coming Soon Validation >> PRF-02: Personal Details displays required markers and keeps State disabled until Country selected
- Location: tests\profile-validation.spec.ts:18:3

# Error details

```
Error: locator.inputValue: Error: strict mode violation: getByRole('combobox', { name: /Country/i }) resolved to 2 elements:
    1) <select aria-label="Phone country code">…</select> aka getByLabel('Phone country code')
    2) <select>…</select> aka getByLabel('CountrySelect')

Call log:
  - waiting for getByRole('combobox', { name: /Country/i })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary [ref=e4]:
    - button "CampusPe home" [ref=e5] [cursor=pointer]:
      - img "CampusPe" [ref=e6]
    - button "Collapse sidebar" [expanded] [ref=e7] [cursor=pointer]
    - navigation "Dashboard navigation" [ref=e11]:
      - paragraph [ref=e12]: Discover
      - button "Overview" [ref=e13] [cursor=pointer]
      - button "Jobs" [ref=e17] [cursor=pointer]
      - paragraph [ref=e22]: My activity
      - button "Applications" [ref=e23] [cursor=pointer]
      - button "Tracker inbox" [ref=e28] [cursor=pointer]
      - paragraph [ref=e32]: My career
      - button "Resume & Profile 10%" [ref=e33] [cursor=pointer]:
        - text: Resume & Profile
        - generic [ref=e38]: 10%
      - paragraph [ref=e39]: Support
      - button "Help" [ref=e40] [cursor=pointer]
    - button "Auto Apply Install extension" [ref=e45] [cursor=pointer]:
      - generic [ref=e46]:
        - generic [ref=e47]: Auto Apply
        - generic [ref=e48]: Install extension
    - button "A Avinash Free" [ref=e52] [cursor=pointer]:
      - generic [ref=e53]: A
      - generic [ref=e54]:
        - generic [ref=e55]: Avinash
        - generic [ref=e56]: Free
  - main [ref=e59]:
    - generic [ref=e60]:
      - navigation "CampusPe" [ref=e61]:
        - link [ref=e62] [cursor=pointer]:
          - /url: /coming-soon/college
          - text: Colleges
          - emphasis [ref=e63]: Soon
        - link [ref=e64] [cursor=pointer]:
          - /url: /coming-soon/company
          - text: Employers
          - emphasis [ref=e65]: Soon
        - link "Jobs" [ref=e66] [cursor=pointer]:
          - /url: /
      - button "Tracker inbox, 0 messages" [ref=e67] [cursor=pointer]
      - button "A Avinash" [ref=e72] [cursor=pointer]:
        - generic [ref=e73]: A
        - generic [ref=e74]: Avinash
    - generic [ref=e78]:
      - generic [ref=e79]:
        - paragraph [ref=e80]: Setting › Setup Profile
        - heading "Account & Profile Settings" [level=1] [ref=e82]
      - tablist [ref=e83]:
        - tab "Profile" [selected] [ref=e84] [cursor=pointer]
        - tab "Password & Security" [ref=e88] [cursor=pointer]
      - generic [ref=e92]:
        - complementary [ref=e93]:
          - generic [ref=e94]:
            - button "Add profile photo" [ref=e96] [cursor=pointer]
            - generic [ref=e102]: Avinash Singh
            - button "Add your professional title" [ref=e103]
            - generic [ref=e104]:
              - generic [ref=e105]: Profile completeness
              - emphasis [ref=e106]: 10%
            - generic [ref=e109]: Complete your remaining details.
          - generic [ref=e110] [cursor=pointer]:
            - generic [ref=e111]:
              - text: Open to Work
              - emphasis [ref=e112]: Inactive
            - switch "Open to Work Inactive" [ref=e113]
          - paragraph [ref=e114]: Profile setup
          - navigation "Profile setup steps" [ref=e115]:
            - button "Personal details" [ref=e116] [cursor=pointer]
            - button "2 Education" [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: "2"
              - text: Education
            - button "3 Experience" [ref=e122] [cursor=pointer]:
              - generic [ref=e123]: "3"
              - text: Experience
            - button "4 Projects" [ref=e124] [cursor=pointer]:
              - generic [ref=e125]: "4"
              - text: Projects
            - button "5 Skills & interests" [ref=e126] [cursor=pointer]:
              - generic [ref=e127]: "5"
              - text: Skills & interests
            - button "6 Job preferences" [ref=e128] [cursor=pointer]:
              - generic [ref=e129]: "6"
              - text: Job preferences
            - button "7 Additional information" [ref=e130] [cursor=pointer]:
              - generic [ref=e131]: "7"
              - text: Additional information
          - generic [ref=e132]:
            - paragraph [ref=e133]:
              - text: Social & links
              - button "+ Add Link" [ref=e134] [cursor=pointer]
            - textbox "LinkedIn" [ref=e138]:
              - /placeholder: linkedin.com/in/username
            - textbox "GitHub" [ref=e142]:
              - /placeholder: github.com/username
            - textbox "X (Twitter)" [ref=e147]:
              - /placeholder: "@handle (X/Twitter)"
            - textbox "Portfolio" [ref=e152]:
              - /placeholder: https://yourportfolio.dev
        - generic [ref=e153]:
          - generic [ref=e154]:
            - generic [ref=e160]:
              - heading "Upload Your Resume" [level=2] [ref=e161]
              - paragraph [ref=e162]: Upload your resume to fill in your personal details, experience, skills and projects automatically.
            - generic [ref=e163]:
              - paragraph [ref=e168]:
                - text: Drop your resume here, or
                - button "browse files" [ref=e169] [cursor=pointer]
              - generic [ref=e170]: Supports PDF, DOC, DOCX up to 10 MB
              - button "Browse files" [ref=e171] [cursor=pointer]
            - button "Choose File" [ref=e172]
          - generic [ref=e173]:
            - generic [ref=e175]:
              - heading "Personal Information" [level=2] [ref=e176]
              - paragraph [ref=e177]: Update your personal details and primary contact information.
            - generic [ref=e178]:
              - generic [ref=e179]:
                - generic [ref=e180]: First Name *
                - textbox "First Name *" [ref=e181]:
                  - /placeholder: e.g. Aarav
                  - text: Avinash
              - generic [ref=e182]:
                - generic [ref=e183]: Last Name
                - textbox "Last Name" [ref=e184]:
                  - /placeholder: e.g. Sharma
                  - text: Singh
              - generic [ref=e185]:
                - generic [ref=e186]: Phone Number *
                - generic [ref=e187]:
                  - combobox "Phone country code" [ref=e188]:
                    - option "AF +93"
                    - option "AX +358-18"
                    - option "AL +355"
                    - option "DZ +213"
                    - option "AS +1-684"
                    - option "AD +376"
                    - option "AO +244"
                    - option "AI +1-264"
                    - option "AQ +672"
                    - option "AG +1-268"
                    - option "AR +54"
                    - option "AM +374"
                    - option "AW +297"
                    - option "AU +61"
                    - option "AT +43"
                    - option "AZ +994"
                    - option "BS +1-242"
                    - option "BH +973"
                    - option "BD +880"
                    - option "BB +1-246"
                    - option "BY +375"
                    - option "BE +32"
                    - option "BZ +501"
                    - option "BJ +229"
                    - option "BM +1-441"
                    - option "BT +975"
                    - option "BO +591"
                    - option "BA +387"
                    - option "BW +267"
                    - option "BV +0055"
                    - option "BR +55"
                    - option "IO +246"
                    - option "BN +673"
                    - option "BG +359"
                    - option "BF +226"
                    - option "BI +257"
                    - option "KH +855"
                    - option "CM +237"
                    - option "CA +1"
                    - option "CV +238"
                    - option "KY +1-345"
                    - option "CF +236"
                    - option "TD +235"
                    - option "CL +56"
                    - option "CN +86"
                    - option "CX +61"
                    - option "CC +61"
                    - option "CO +57"
                    - option "KM +269"
                    - option "CG +242"
                    - option "CD +243"
                    - option "CK +682"
                    - option "CR +506"
                    - option "CI +225"
                    - option "HR +385"
                    - option "CU +53"
                    - option "CY +357"
                    - option "CZ +420"
                    - option "DK +45"
                    - option "DJ +253"
                    - option "DM +1-767"
                    - option "DO +1-809 and 1-829"
                    - option "TL +670"
                    - option "EC +593"
                    - option "EG +20"
                    - option "SV +503"
                    - option "GQ +240"
                    - option "ER +291"
                    - option "EE +372"
                    - option "ET +251"
                    - option "FK +500"
                    - option "FO +298"
                    - option "FJ +679"
                    - option "FI +358"
                    - option "FR +33"
                    - option "GF +594"
                    - option "PF +689"
                    - option "TF +262"
                    - option "GA +241"
                    - option "GM +220"
                    - option "GE +995"
                    - option "DE +49"
                    - option "GH +233"
                    - option "GI +350"
                    - option "GR +30"
                    - option "GL +299"
                    - option "GD +1-473"
                    - option "GP +590"
                    - option "GU +1-671"
                    - option "GT +502"
                    - option "GG +44-1481"
                    - option "GN +224"
                    - option "GW +245"
                    - option "GY +592"
                    - option "HT +509"
                    - option "HM +672"
                    - option "HN +504"
                    - option "HK +852"
                    - option "HU +36"
                    - option "IS +354"
                    - option "IN +91" [selected]
                    - option "ID +62"
                    - option "IR +98"
                    - option "IQ +964"
                    - option "IE +353"
                    - option "IL +972"
                    - option "IT +39"
                    - option "JM +1-876"
                    - option "JP +81"
                    - option "JE +44-1534"
                    - option "JO +962"
                    - option "KZ +7"
                    - option "KE +254"
                    - option "KI +686"
                    - option "KP +850"
                    - option "KR +82"
                    - option "KW +965"
                    - option "KG +996"
                    - option "LA +856"
                    - option "LV +371"
                    - option "LB +961"
                    - option "LS +266"
                    - option "LR +231"
                    - option "LY +218"
                    - option "LI +423"
                    - option "LT +370"
                    - option "LU +352"
                    - option "MO +853"
                    - option "MK +389"
                    - option "MG +261"
                    - option "MW +265"
                    - option "MY +60"
                    - option "MV +960"
                    - option "ML +223"
                    - option "MT +356"
                    - option "IM +44-1624"
                    - option "MH +692"
                    - option "MQ +596"
                    - option "MR +222"
                    - option "MU +230"
                    - option "YT +262"
                    - option "MX +52"
                    - option "FM +691"
                    - option "MD +373"
                    - option "MC +377"
                    - option "MN +976"
                    - option "ME +382"
                    - option "MS +1-664"
                    - option "MA +212"
                    - option "MZ +258"
                    - option "MM +95"
                    - option "NA +264"
                    - option "NR +674"
                    - option "NP +977"
                    - option "BQ +599"
                    - option "NL +31"
                    - option "NC +687"
                    - option "NZ +64"
                    - option "NI +505"
                    - option "NE +227"
                    - option "NG +234"
                    - option "NU +683"
                    - option "NF +672"
                    - option "MP +1-670"
                    - option "NO +47"
                    - option "OM +968"
                    - option "PK +92"
                    - option "PW +680"
                    - option "PS +970"
                    - option "PA +507"
                    - option "PG +675"
                    - option "PY +595"
                    - option "PE +51"
                    - option "PH +63"
                    - option "PN +870"
                    - option "PL +48"
                    - option "PT +351"
                    - option "PR +1-787 and 1-939"
                    - option "QA +974"
                    - option "RE +262"
                    - option "RO +40"
                    - option "RU +7"
                    - option "RW +250"
                    - option "SH +290"
                    - option "KN +1-869"
                    - option "LC +1-758"
                    - option "PM +508"
                    - option "VC +1-784"
                    - option "BL +590"
                    - option "MF +590"
                    - option "WS +685"
                    - option "SM +378"
                    - option "ST +239"
                    - option "SA +966"
                    - option "SN +221"
                    - option "RS +381"
                    - option "SC +248"
                    - option "SL +232"
                    - option "SG +65"
                    - option "SK +421"
                    - option "SI +386"
                    - option "SB +677"
                    - option "SO +252"
                    - option "ZA +27"
                    - option "GS +500"
                    - option "SS +211"
                    - option "ES +34"
                    - option "LK +94"
                    - option "SD +249"
                    - option "SR +597"
                    - option "SJ +47"
                    - option "SZ +268"
                    - option "SE +46"
                    - option "CH +41"
                    - option "SY +963"
                    - option "TW +886"
                    - option "TJ +992"
                    - option "TZ +255"
                    - option "TH +66"
                    - option "TG +228"
                    - option "TK +690"
                    - option "TO +676"
                    - option "TT +1-868"
                    - option "TN +216"
                    - option "TR +90"
                    - option "TM +993"
                    - option "TC +1-649"
                    - option "TV +688"
                    - option "UG +256"
                    - option "UA +380"
                    - option "AE +971"
                    - option "GB +44"
                    - option "US +1"
                    - option "UM +1"
                    - option "UY +598"
                    - option "UZ +998"
                    - option "VU +678"
                    - option "VA +379"
                    - option "VE +58"
                    - option "VN +84"
                    - option "VG +1-284"
                    - option "VI +1-340"
                    - option "WF +681"
                    - option "EH +212"
                    - option "YE +967"
                    - option "ZM +260"
                    - option "ZW +263"
                    - option "XK +383"
                    - option "CW +599"
                    - option "SX +1721"
                  - textbox "98765 43210" [ref=e189]: "6005215206"
              - generic [ref=e190]:
                - generic [ref=e191]: Email Address
                - textbox "Email Address" [ref=e193]: avinashsingh60005@gmail.com
              - generic [ref=e197]:
                - generic [ref=e198]: Country
                - combobox "Country" [ref=e199]:
                  - option "Select country" [selected]
                  - option "Afghanistan"
                  - option "Aland Islands"
                  - option "Albania"
                  - option "Algeria"
                  - option "American Samoa"
                  - option "Andorra"
                  - option "Angola"
                  - option "Anguilla"
                  - option "Antarctica"
                  - option "Antigua And Barbuda"
                  - option "Argentina"
                  - option "Armenia"
                  - option "Aruba"
                  - option "Australia"
                  - option "Austria"
                  - option "Azerbaijan"
                  - option "The Bahamas"
                  - option "Bahrain"
                  - option "Bangladesh"
                  - option "Barbados"
                  - option "Belarus"
                  - option "Belgium"
                  - option "Belize"
                  - option "Benin"
                  - option "Bermuda"
                  - option "Bhutan"
                  - option "Bolivia"
                  - option "Bosnia and Herzegovina"
                  - option "Botswana"
                  - option "Bouvet Island"
                  - option "Brazil"
                  - option "British Indian Ocean Territory"
                  - option "Brunei"
                  - option "Bulgaria"
                  - option "Burkina Faso"
                  - option "Burundi"
                  - option "Cambodia"
                  - option "Cameroon"
                  - option "Canada"
                  - option "Cape Verde"
                  - option "Cayman Islands"
                  - option "Central African Republic"
                  - option "Chad"
                  - option "Chile"
                  - option "China"
                  - option "Christmas Island"
                  - option "Cocos (Keeling) Islands"
                  - option "Colombia"
                  - option "Comoros"
                  - option "Congo"
                  - option "Democratic Republic of the Congo"
                  - option "Cook Islands"
                  - option "Costa Rica"
                  - option "Cote D'Ivoire (Ivory Coast)"
                  - option "Croatia"
                  - option "Cuba"
                  - option "Cyprus"
                  - option "Czech Republic"
                  - option "Denmark"
                  - option "Djibouti"
                  - option "Dominica"
                  - option "Dominican Republic"
                  - option "East Timor"
                  - option "Ecuador"
                  - option "Egypt"
                  - option "El Salvador"
                  - option "Equatorial Guinea"
                  - option "Eritrea"
                  - option "Estonia"
                  - option "Ethiopia"
                  - option "Falkland Islands"
                  - option "Faroe Islands"
                  - option "Fiji Islands"
                  - option "Finland"
                  - option "France"
                  - option "French Guiana"
                  - option "French Polynesia"
                  - option "French Southern Territories"
                  - option "Gabon"
                  - option "The Gambia"
                  - option "Georgia"
                  - option "Germany"
                  - option "Ghana"
                  - option "Gibraltar"
                  - option "Greece"
                  - option "Greenland"
                  - option "Grenada"
                  - option "Guadeloupe"
                  - option "Guam"
                  - option "Guatemala"
                  - option "Guernsey and Alderney"
                  - option "Guinea"
                  - option "Guinea-Bissau"
                  - option "Guyana"
                  - option "Haiti"
                  - option "Heard Island and McDonald Islands"
                  - option "Honduras"
                  - option "Hong Kong S.A.R."
                  - option "Hungary"
                  - option "Iceland"
                  - option "India"
                  - option "Indonesia"
                  - option "Iran"
                  - option "Iraq"
                  - option "Ireland"
                  - option "Israel"
                  - option "Italy"
                  - option "Jamaica"
                  - option "Japan"
                  - option "Jersey"
                  - option "Jordan"
                  - option "Kazakhstan"
                  - option "Kenya"
                  - option "Kiribati"
                  - option "North Korea"
                  - option "South Korea"
                  - option "Kuwait"
                  - option "Kyrgyzstan"
                  - option "Laos"
                  - option "Latvia"
                  - option "Lebanon"
                  - option "Lesotho"
                  - option "Liberia"
                  - option "Libya"
                  - option "Liechtenstein"
                  - option "Lithuania"
                  - option "Luxembourg"
                  - option "Macau S.A.R."
                  - option "Macedonia"
                  - option "Madagascar"
                  - option "Malawi"
                  - option "Malaysia"
                  - option "Maldives"
                  - option "Mali"
                  - option "Malta"
                  - option "Man (Isle of)"
                  - option "Marshall Islands"
                  - option "Martinique"
                  - option "Mauritania"
                  - option "Mauritius"
                  - option "Mayotte"
                  - option "Mexico"
                  - option "Micronesia"
                  - option "Moldova"
                  - option "Monaco"
                  - option "Mongolia"
                  - option "Montenegro"
                  - option "Montserrat"
                  - option "Morocco"
                  - option "Mozambique"
                  - option "Myanmar"
                  - option "Namibia"
                  - option "Nauru"
                  - option "Nepal"
                  - option "Bonaire, Sint Eustatius and Saba"
                  - option "Netherlands"
                  - option "New Caledonia"
                  - option "New Zealand"
                  - option "Nicaragua"
                  - option "Niger"
                  - option "Nigeria"
                  - option "Niue"
                  - option "Norfolk Island"
                  - option "Northern Mariana Islands"
                  - option "Norway"
                  - option "Oman"
                  - option "Pakistan"
                  - option "Palau"
                  - option "Palestinian Territory Occupied"
                  - option "Panama"
                  - option "Papua new Guinea"
                  - option "Paraguay"
                  - option "Peru"
                  - option "Philippines"
                  - option "Pitcairn Island"
                  - option "Poland"
                  - option "Portugal"
                  - option "Puerto Rico"
                  - option "Qatar"
                  - option "Reunion"
                  - option "Romania"
                  - option "Russia"
                  - option "Rwanda"
                  - option "Saint Helena"
                  - option "Saint Kitts And Nevis"
                  - option "Saint Lucia"
                  - option "Saint Pierre and Miquelon"
                  - option "Saint Vincent And The Grenadines"
                  - option "Saint-Barthelemy"
                  - option "Saint-Martin (French part)"
                  - option "Samoa"
                  - option "San Marino"
                  - option "Sao Tome and Principe"
                  - option "Saudi Arabia"
                  - option "Senegal"
                  - option "Serbia"
                  - option "Seychelles"
                  - option "Sierra Leone"
                  - option "Singapore"
                  - option "Slovakia"
                  - option "Slovenia"
                  - option "Solomon Islands"
                  - option "Somalia"
                  - option "South Africa"
                  - option "South Georgia"
                  - option "South Sudan"
                  - option "Spain"
                  - option "Sri Lanka"
                  - option "Sudan"
                  - option "Suriname"
                  - option "Svalbard And Jan Mayen Islands"
                  - option "Swaziland"
                  - option "Sweden"
                  - option "Switzerland"
                  - option "Syria"
                  - option "Taiwan"
                  - option "Tajikistan"
                  - option "Tanzania"
                  - option "Thailand"
                  - option "Togo"
                  - option "Tokelau"
                  - option "Tonga"
                  - option "Trinidad And Tobago"
                  - option "Tunisia"
                  - option "Turkey"
                  - option "Turkmenistan"
                  - option "Turks And Caicos Islands"
                  - option "Tuvalu"
                  - option "Uganda"
                  - option "Ukraine"
                  - option "United Arab Emirates"
                  - option "United Kingdom"
                  - option "United States"
                  - option "United States Minor Outlying Islands"
                  - option "Uruguay"
                  - option "Uzbekistan"
                  - option "Vanuatu"
                  - option "Vatican City State (Holy See)"
                  - option "Venezuela"
                  - option "Vietnam"
                  - option "Virgin Islands (British)"
                  - option "Virgin Islands (US)"
                  - option "Wallis And Futuna Islands"
                  - option "Western Sahara"
                  - option "Yemen"
                  - option "Zambia"
                  - option "Zimbabwe"
                  - option "Kosovo"
                  - option "Curaçao"
                  - option "Sint Maarten (Dutch part)"
              - generic [ref=e200]:
                - generic [ref=e201]: State
                - combobox "State" [disabled] [ref=e202]:
                  - option "Select a country first" [selected]
              - generic [ref=e203]:
                - generic [ref=e204]: Pin Code
                - textbox "Pin Code" [ref=e205]:
                  - /placeholder: e.g. 400076
              - generic [ref=e206]:
                - generic [ref=e207]: City
                - textbox "City" [ref=e208]:
                  - /placeholder: e.g. Mumbai
              - generic [ref=e209]:
                - generic [ref=e210]: Date of Birth
                - textbox "Date of Birth" [ref=e211]
              - generic [ref=e212]:
                - generic [ref=e213]: Gender
                - combobox "Gender" [ref=e214]:
                  - option "Select gender" [selected]
                  - option "Male"
                  - option "Female"
                  - option "Non-binary"
                  - option "Decline to self-identify"
          - generic [ref=e215]:
            - generic [ref=e216]:
              - generic [ref=e217]:
                - heading [level=2] [ref=e218]:
                  - text: Portfolio & Professional Links
                  - emphasis [ref=e222]: (optional)
                - paragraph [ref=e223]: Showcase your work and professional profiles.
              - button "Add links" [ref=e224] [cursor=pointer]
            - paragraph [ref=e227]: No links yet. Add LinkedIn, GitHub or your portfolio.
          - generic [ref=e228]:
            - button "Back" [disabled] [ref=e229]
            - button "Skip for now" [ref=e232] [cursor=pointer]
            - button "Save & Continue" [ref=e233] [cursor=pointer]
```

# Test source

```ts
  1   | import { test, expect, requireAuthSession } from '../fixtures/auth.fixture';
  2   | 
  3   | test.describe('CampusPe Profile, Resume Rules, Security & Coming Soon Validation', () => {
  4   |   test.beforeEach(async () => {
  5   |     requireAuthSession();
  6   |   });
  7   | 
  8   |   test('PRF-01: Profile settings loads Profile and Password & Security tabs', async ({
  9   |     profilePage,
  10  |   }) => {
  11  |     await profilePage.open();
  12  |     await expect(profilePage.profileTab).toBeVisible();
  13  |     await expect(profilePage.passwordSecurityTab).toBeVisible();
  14  |     await expect(profilePage.resumeDropzoneText).toBeVisible();
  15  |     await expect(profilePage.firstNameInput).toBeVisible();
  16  |   });
  17  | 
  18  |   test('PRF-02: Personal Details displays required markers and keeps State disabled until Country selected', async ({
  19  |     profilePage,
  20  |   }) => {
  21  |     await profilePage.open();
  22  |     await expect(profilePage.page.getByText('First Name *')).toBeVisible();
  23  |     await expect(profilePage.page.getByText('Phone Number *')).toBeVisible();
  24  | 
  25  |     const stateSelect = profilePage.page.getByRole('combobox', { name: /State/i });
  26  |     const countrySelect = profilePage.page.getByRole('combobox', { name: /Country/i });
> 27  |     const countryVal = await countrySelect.inputValue();
      |                                            ^ Error: locator.inputValue: Error: strict mode violation: getByRole('combobox', { name: /Country/i }) resolved to 2 elements:
  28  |     if (!countryVal) {
  29  |       await expect(stateSelect).toBeDisabled();
  30  |     }
  31  |   });
  32  | 
  33  |   test('PRF-03: Resume Upload dropzone states supported PDF/DOC/DOCX up to 10 MB constraint', async ({
  34  |     profilePage,
  35  |   }) => {
  36  |     await profilePage.open();
  37  |     await expect(profilePage.page.getByText(/Supports PDF, DOC, DOCX up to 10 MB/i)).toBeVisible();
  38  |     await expect(profilePage.resumeFileInput).toHaveAttribute('accept', /pdf|doc/i);
  39  |   });
  40  | 
  41  |   test('PRF-04: All 7 Profile Setup steps navigate cleanly without data mutation', async ({
  42  |     profilePage,
  43  |   }) => {
  44  |     await profilePage.open();
  45  | 
  46  |     await profilePage.goToStep('Education');
  47  |     await expect(profilePage.page.getByRole('heading', { name: 'Education Details', level: 2 })).toBeVisible();
  48  | 
  49  |     await profilePage.goToStep('Experience');
  50  |     await expect(profilePage.page.getByRole('heading', { name: /Do you have any work experience\?/i })).toBeVisible();
  51  | 
  52  |     await profilePage.goToStep('Projects');
  53  |     await expect(profilePage.page.getByRole('heading', { name: 'Project', level: 2 })).toBeVisible();
  54  | 
  55  |     await profilePage.goToStep('Skills & interests');
  56  |     await expect(profilePage.page.getByRole('heading', { name: /Skills & interests/i })).toBeVisible();
  57  | 
  58  |     await profilePage.goToStep('Job preferences');
  59  |     await expect(profilePage.page.getByRole('heading', { name: 'Job Preferences', level: 2 })).toBeVisible();
  60  | 
  61  |     await profilePage.goToStep('Additional information');
  62  |     await expect(profilePage.page.getByRole('heading', { name: 'Voluntary Information', level: 2 })).toBeVisible();
  63  |     await expect(profilePage.page.getByRole('button', { name: 'Save profile' })).toBeVisible();
  64  |   });
  65  | 
  66  |   test('PRF-05: Password & Security displays live strength and mismatch validation (non-destructive)', async ({
  67  |     profilePage,
  68  |   }) => {
  69  |     await profilePage.open();
  70  |     await profilePage.openPasswordSecurityTab();
  71  | 
  72  |     await profilePage.newPasswordInput.fill('123');
  73  |     await profilePage.confirmPasswordInput.fill('456');
  74  | 
  75  |     await expect(profilePage.page.getByText('3 / 64')).toBeVisible();
  76  |     await expect(profilePage.passwordStrengthText).toContainText('Weak');
  77  |     await expect(profilePage.passwordMismatchText).toBeVisible();
  78  |     // Never click Update Password to preserve real account credentials
  79  |   });
  80  | 
  81  |   test('CSN-01: Coming Soon waitlist page validates empty and malformed emails via SPA navigation', async ({
  82  |     overviewPage,
  83  |     sidebar,
  84  |   }) => {
  85  |     await overviewPage.open();
  86  |     await sidebar.clickTopColleges();
  87  |     await expect(overviewPage.page).toHaveURL(/\/coming-soon\/college/);
  88  | 
  89  |     const emailInput = overviewPage.page.getByRole('textbox', { name: 'Email address' });
  90  |     const notifyBtn = overviewPage.page.getByRole('button', { name: 'Notify Me' });
  91  | 
  92  |     await notifyBtn.click();
  93  |     await expect(overviewPage.page.getByText('Enter a valid email address.')).toBeVisible();
  94  | 
  95  |     await emailInput.fill('not-an-email');
  96  |     await notifyBtn.click();
  97  |     await expect(overviewPage.page.getByText('Enter a valid email address.')).toBeVisible();
  98  |   });
  99  | });
  100 | 
```