# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: jobs-and-ai.spec.ts >> CampusPe Jobs Discovery & AI Assistant >> JOB-06: Pagination increments offset and Job Details drawer opens/closes non-destructively
- Location: tests\jobs-and-ai.spec.ts:99:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Qualifications', level: 4 })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Qualifications', level: 4 }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Qualifications', level: 4 })

```

```yaml
- complementary:
  - button "CampusPe home":
    - img "CampusPe"
  - button "Collapse sidebar" [expanded]
  - navigation "Dashboard navigation":
    - paragraph: Discover
    - button "Overview"
    - button "Jobs"
    - paragraph: My activity
    - button "Applications"
    - button "Tracker inbox"
    - paragraph: My career
    - button "Resume & Profile 10%"
    - paragraph: Support
    - button "Help"
  - button "Auto Apply Install extension"
  - button "A Avinash Free"
- main:
  - navigation "CampusPe":
    - link "Colleges Soon":
      - /url: /coming-soon/college
      - text: Colleges
      - emphasis: Soon
    - link "Employers Soon":
      - /url: /coming-soon/company
      - text: Employers
      - emphasis: Soon
    - link "Jobs":
      - /url: /
  - button "Tracker inbox, 0 messages"
  - button "A Avinash"
  - paragraph: Wednesday, December 2
  - heading "Good afternoon, Avinash." [level=1]
  - paragraph: Here are roles that look promising for you.
  - main:
    - region "Filters":
      - text: Job Type
      - emphasis: 4,304 jobs
      - group "Job type":
        - button "All Types"
        - button "Full-Time"
        - button "Part-Time"
        - button "Internship"
        - button "Freelance"
        - button "Gig/Flexible"
        - group "Region":
          - button "India"
          - button "Worldwide"
      - textbox "Location"
      - button "Work Mode"
      - button "Experience"
      - button "Sort By"
      - button "Salary"
      - button "Posted"
    - text: Find Jobs That Match Your Skills Get personalized job recommendations based on your skills.
    - button "Upload Resume"
    - list:
      - listitem:
        - heading "Full Stack Software Engineer - Future Opportunities Full-Time" [level=2]:
          - button "Full Stack Software Engineer - Future Opportunities"
          - text: Full-Time
        - paragraph: OneImaging • Remote • Posted 1d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "General Accountant - Accounts Payable Full-Time" [level=2]:
          - button "General Accountant - Accounts Payable"
          - text: Full-Time
        - paragraph: Upsun • Remote · Anywhere in the World • Posted 8d ago
        - text: Salary not disclosed Skills required Product Accounting Logistics
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Senior Lead - Strategy & Operations Full-Time" [level=2]:
          - button "Senior Lead - Strategy & Operations"
          - text: Full-Time
        - paragraph: Browserstack • Mumbai Remote • Posted Just now
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Manager Compliance Full-Time" [level=2]:
          - button "Manager Compliance"
          - text: Full-Time
        - paragraph: MongoDB • Gurugram In-Office • Posted 6d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Lakebase Sales Specialist, Nordics Full-Time" [level=2]:
          - button "Lakebase Sales Specialist, Nordics"
          - text: Full-Time
        - paragraph: Databricks • Remote · Anywhere in the World • Posted 6d ago
        - text: Salary not disclosed Skills required Go SQL PostgreSQL +2 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Field Support Specialist - San Antonio Metro Area Full-Time" [level=2]:
          - button "Field Support Specialist - San Antonio Metro Area"
          - text: Full-Time
        - paragraph: eyebot • Remote • Posted 15h ago
        - strong: ₹51–68 LPA
        - text: Skills required Logistics Sales Communication
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Staff Program Manager Full-Time" [level=2]:
          - button "Staff Program Manager"
          - text: Full-Time
        - paragraph: Conga • India - Bangalore In-Office • Posted 16h ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Senior Data Scientist Full-Time" [level=2]:
          - button "Senior Data Scientist"
          - text: Full-Time
        - paragraph: Clover Health • Remote · Anywhere in the World • Posted 2d ago
        - text: Salary not disclosed Skills required Product
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Growth Management - CVM Full-Time" [level=2]:
          - button "Growth Management - CVM"
          - text: Full-Time
        - paragraph: Paytm • Noida, Uttar Pradesh In-Office • Posted 5d ago
        - text: Salary not disclosed Skills required Product Product Management
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Permit-Ready Ground Solar Layout Freelance" [level=2]:
          - button "Permit-Ready Ground Solar Layout"
          - text: Freelance
        - paragraph: Freelancer client • Remote · Project • Posted 9h ago
        - strong: $250–750 USD
        - text: Skills required CAD/CAM Mechanical Engineering Electrical Engineering +3 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Safety, Health & Environment Specialist Full-Time" [level=2]:
          - button "Safety, Health & Environment Specialist"
          - text: Full-Time
        - paragraph: AECOM • Cuttack, SCB PROJECT, India In-Office • Posted 15d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Senior AI Engineer - Enterprise Agentic Systems Full-Time" [level=2]:
          - button "Senior AI Engineer - Enterprise Agentic Systems"
          - text: Full-Time
        - paragraph: Rubrik • Bengaluru, India In-Office • Posted 14h ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Security Engineer, Offensive Security Full-Time" [level=2]:
          - button "Security Engineer, Offensive Security"
          - text: Full-Time
        - paragraph: Dropbox • Remote · Anywhere in the World • Posted 1d ago
        - text: Salary not disclosed Skills required Product
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Manager, SOX PMO - Business Process Full-Time" [level=2]:
          - button "Manager, SOX PMO - Business Process"
          - text: Full-Time
        - paragraph: GitLab • Remote, India • Posted 1d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "IN_Senior Associate_SAP SD_SAP_Advisory_Hyderabad Full-Time" [level=2]:
          - button "IN_Senior Associate_SAP SD_SAP_Advisory_Hyderabad"
          - text: Full-Time
        - paragraph: PwC • Mumbai Shivaji Park In-Office • Posted 2h ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Lead, Technical Services Engineer - Partners Full-Time" [level=2]:
          - button "Lead, Technical Services Engineer - Partners"
          - text: Full-Time
        - paragraph: MongoDB • Bengaluru In-Office • Posted 6d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Senior Account Executive, Digital Natives - India (Bangalore) Full-Time" [level=2]:
          - button "Senior Account Executive, Digital Natives - India (Bangalore)"
          - text: Full-Time
        - paragraph: Neo4j • Bangalore, India In-Office • Posted 13d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Principal Engineer Full-Time" [level=2]:
          - button "Principal Engineer"
          - text: Full-Time
        - paragraph: Quince • Bengaluru, Karnataka +1 In-Office • Posted 23d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Finalize WordPress Fiction Platform -- 2 Freelance" [level=2]:
          - button "Finalize WordPress Fiction Platform -- 2"
          - text: Freelance
        - paragraph: Freelancer client • Remote · Project • Posted 7h ago
        - strong: $250–750 USD
        - text: Skills required PHP JavaScript WordPress +3 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Associate STEM Content Analyst - Biosis Full-Time" [level=2]:
          - button "Associate STEM Content Analyst - Biosis"
          - text: Full-Time
        - paragraph: Clarivate • India - Chennai In-Office • Posted 6d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Application SW Dev Experts, Matlab Modelling Full-Time" [level=2]:
          - button "Application SW Dev Experts, Matlab Modelling"
          - text: Full-Time
        - paragraph: Bosch Group • bangalore, India In-Office • Posted 6d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Software Engineer - Full Stack Full-Time" [level=2]:
          - button "Software Engineer - Full Stack"
          - text: Full-Time
        - paragraph: Weir • Bangalore In-Office • Posted Recently
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Senior - Executive Videoeditor Full-Time" [level=2]:
          - button "Senior - Executive Videoeditor"
          - text: Full-Time
        - paragraph: SWIGGY • Mumbai, MH, India In-Office • Posted 9d ago
        - text: Salary not disclosed Skills required Writing/Editing
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Executive - E-Commerce Warehousing - Hyderabad Full-Time" [level=2]:
          - button "Executive - E-Commerce Warehousing - Hyderabad"
          - text: Full-Time
        - paragraph: Rentokil Initial • Hyderabad, Telangana +1 In-Office • Posted 15d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Director of Product, Logistics Full-Time" [level=2]:
          - button "Director of Product, Logistics"
          - text: Full-Time
        - paragraph: Instacart • Remote · Anywhere in the World • Posted 3d ago
        - text: Salary not disclosed Skills required Product Logistics Leadership
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Assistant Manager- CX & Ops Full-Time" [level=2]:
          - button "Assistant Manager- CX & Ops"
          - text: Full-Time
        - paragraph: SWIGGY • Bengaluru, KA, India In-Office • Posted 4d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Application Developer/Data Analyst Full-Time" [level=2]:
          - button "Application Developer/Data Analyst"
          - text: Full-Time
        - paragraph: Alira Health • Remote · India • Posted 4h ago
        - text: Salary not disclosed Skills required Developer Data Science Data Analysis +5 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Senior Analyst Full-Time" [level=2]:
          - button "Senior Analyst"
          - text: Full-Time
        - paragraph: NielsenIQ • Remote, India • Posted 2d ago
        - text: Salary not disclosed Skills required General Business
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Carry Bag & Label Vector Design Freelance" [level=2]:
          - button "Carry Bag & Label Vector Design"
          - text: Freelance
        - paragraph: Freelancer client • Remote · Project • Posted 6h ago
        - strong: ₹600–1500 INR
        - text: Skills required Graphic Design Logo Design Illustrator +3 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Corporate Accounting Analyst (Bangalore) Full-Time" [level=2]:
          - button "Corporate Accounting Analyst (Bangalore)"
          - text: Full-Time
        - paragraph: Stripe • Bengaluru In-Office • Posted 12d ago
        - text: Salary not disclosed Skills required Accounting
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Staff Software Engineer, Backend Full-Time" [level=2]:
          - button "Staff Software Engineer, Backend"
          - text: Full-Time
        - paragraph: Customer.Io • Remote · Anywhere in the World • Posted 4d ago
        - text: Salary not disclosed Skills required React Go Product +1 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Software Engr I Full-Time" [level=2]:
          - button "Software Engr I"
          - text: Full-Time
        - paragraph: Honeywell Aerospace • India In-Office • Posted 9d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Customer Success Account Manager - Basic Full-Time" [level=2]:
          - button "Customer Success Account Manager - Basic"
          - text: Full-Time
        - paragraph: Samsara • Remote · Anywhere in the World • Posted 3h ago
        - text: Salary not disclosed Skills required Product Customer Support
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Full Stack Engineer 3 (6-9 Years) Full-Time" [level=2]:
          - button "Full Stack Engineer 3 (6-9 Years)"
          - text: Full-Time
        - paragraph: Photon Interactive UK Limited • India In-Office • Posted 2d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Senior Technical Writer Full-Time" [level=2]:
          - button "Senior Technical Writer"
          - text: Full-Time
        - paragraph: MongoDB • Bengaluru, Gurugram +1 In-Office • Posted 6d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Senior Manager - Advisory Account Management Full-Time" [level=2]:
          - button "Senior Manager - Advisory Account Management"
          - text: Full-Time
        - paragraph: Freshworks • Bengaluru, India In-Office • Posted 8d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "Deputy IT Product Owner - SAP Production to Stock ( P2S) Full-Time" [level=2]:
          - button "Deputy IT Product Owner - SAP Production to Stock ( P2S)"
          - text: Full-Time
        - paragraph: Bosch Group • bangalore, India In-Office • Posted 13d ago
        - text: Salary not disclosed Skills required Product
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
      - listitem:
        - heading "News Websites Data Scraper Needed Freelance" [level=2]:
          - button "News Websites Data Scraper Needed"
          - text: Freelance
        - paragraph: Freelancer client • Remote · Project • Posted 3h ago
        - strong: ₹750–1250 INR
        - text: Skills required Python Web Scraping Software Architecture +3 more
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Operations Data Developer Full-Time" [level=2]:
          - button "Operations Data Developer"
          - text: Full-Time
        - paragraph: Vertiv Group Corp. • Ambernath, India In-Office • Posted 2d ago
        - text: Salary not disclosed
        - button "View Details"
        - button "Apply"
      - listitem:
        - heading "Talent Acquisition Intern Internship" [level=2]:
          - button "Talent Acquisition Intern"
          - text: Internship
        - paragraph: Paytm • Gurugram, Haryana In-Office • Posted 1d ago
        - text: "Salary not disclosed 3 Months Start: Immediate Skills required OCL Recruitment Communication +1 more"
        - button "View Details"
        - button "Auto Apply"
        - button "Apply"
    - button "Load more jobs"
  - textbox "Ask CampusPe anything":
    - /placeholder: Ask CampusPe anything...
  - button "Search by voice"
  - button "Search" [disabled]
  - dialog "Full Stack Software Engineer - Future Opportunities at OneImaging":
    - strong: OneImaging
    - link "job-boards.greenhouse.io":
      - /url: https://job-boards.greenhouse.io/oneimaging/jobs/4018408009
    - button "Share job"
    - button "Close"
    - heading "Full Stack Software Engineer - Future Opportunities" [level=2]
    - paragraph: "Full-Time Remote Remote Posted: 30-11-2026"
    - heading "Job Description" [level=3]
    - paragraph: Radiology is the second most used healthcare service, used by over 51% of the workforce annually. Despite the critical role of radiology in healthcare, the process for undergoing a medical imaging exam has remained unchanged for decades. OneImaging is solving this with a concierge approach and a premium-quality radiology network of over 5,000 vetted providers across 48 states, which also reduces imaging costs by 60-80%. Our solution helps patients and families access essential radiology services at fair prices and without surprise bills, all while delivering immediate savings and ROI for employers and payers on every exam.
    - paragraph: We're always interested in connecting with talented engineers as we continue to grow at OneImaging. Although we're not actively hiring for this position at the moment, we welcome expressions of interest for future opportunities. Our recruiting team will reach out if a position becomes available that aligns with your experience.
    - paragraph: We are seeking a versatile Full Stack Software Engineer who can contribute across our entire technology stack. You'll help architect and build end-to-end solutions for our healthcare platform, from intuitive user interfaces to robust backend services. This role involves developing features that span our React frontend and TypeScript/Node.js backend, ensuring seamless integration and optimal performance throughout our patient and provider experiences.
    - paragraph: "What you'll do:"
    - list:
      - listitem: Design and implement full stack features using TypeScript, React, Next.js, Node.js, Express, and PostgreSQL
    - list:
      - listitem: Build responsive, accessible frontend interfaces that provide exceptional user experiences for patients and healthcare providers
    - list:
      - listitem: Develop scalable backend services and RESTful APIs with comprehensive authentication, authorization, and HIPAA-compliant audit logging
    - list:
      - listitem: Create reusable React components and maintain consistent design patterns across the application
    - list:
      - listitem: Implement state management solutions and optimize frontend performance for complex healthcare workflows
    - list:
      - listitem: Write comprehensive tests across the stack, including unit tests, integration tests, and end-to-end tests
    - list:
      - listitem: Align with UI/UX designs and PRDs to translate screens and prototypes into production-ready features
    - list:
      - listitem: Work closely with data engineering teams to integrate analytics and business intelligence capabilities
    - list:
      - listitem: Participate in architecture decisions that impact both frontend and backend systems
    - list:
      - listitem: Optimize application performance, troubleshoot issues across the stack, and ensure minimal downtime
    - list:
      - listitem: Leverage AWS services for deployment, including S3, CloudFront, Route 53, App Runner, and Fargate
    - list:
      - listitem: Maintain clear documentation for APIs, component libraries, and architectural decisions
    - paragraph: "About you:"
    - list:
      - listitem: B.S. in Computer Science, Engineering, or related technical discipline with 4+ years of full stack development experience, or 6+ years of relevant industry experience
    - list:
      - listitem: Strong proficiency in TypeScript and JavaScript across both frontend and backend environments
    - list:
      - listitem: Expertise with React, Next.js, and modern frontend build tools (Webpack, Vite, etc.)
    - list:
      - listitem: Proven experience with Node.js, Express, and RESTful API development
    - list:
      - listitem: Solid understanding of both MongoDB (Mongoose) and PostgreSQL database systems
    - list:
      - listitem: Experience with responsive design, CSS-in-JS solutions, and frontend performance optimization
    - list:
      - listitem: Familiarity with testing frameworks including Jest, React Testing Library, and Cypress
    - list:
      - listitem: Understanding of web security best practices and experience implementing secure authentication/authorization
    - list:
      - listitem: Strong problem-solving skills and ability to debug issues across the entire stack
    - list:
      - listitem: Excellent communication skills and ability to work effectively in cross-functional teams
    - paragraph: "Preferred:"
    - list:
      - listitem: Experience with healthcare data standards (FHIR, HL7, DICOM) and handling sensitive medical data
    - list:
      - listitem: Familiarity with HIPAA compliance requirements and security best practices
    - list:
      - listitem: Knowledge of containerization (Docker) and microservices architecture
    - list:
      - listitem: Proficiency with AWS services and cloud-native development
    - list:
      - listitem: Experience with CI/CD pipelines and DevOps practices
    - list:
      - listitem: Familiarity with server-side rendering and Next.js optimization techniques
    - list:
      - listitem: Experience integrating AI/ML services (OCR, LLM) into web applications
    - list:
      - listitem: Understanding of accessibility standards (WCAG) and inclusive design principles
    - paragraph: The base salary range for this position is $120,000 - $180,000. Individual compensation will depend on various factors, including qualifications, skills, experience, location, and applicable laws. In addition to base salary, this role is eligible to participate in our equity incentive and competitive benefits plans.
    - paragraph: "Fraud and Security Notice:"
    - paragraph: Please be aware of recent job scam attempts. Our team uses the oneimaging.com email domain exclusively. If you have been contacted by someone claiming to be a OneImaging recruiter or a hiring manager from a different domain about a potential job, please report it to law enforcement here and to candidateprotection@oneimaging.com .
    - paragraph: "Equal Employment Opportunity:"
    - paragraph: OneImaging is proud to be an Equal Employment Opportunity employer and values diversity in the workplace. We do not discriminate based upon race, religion, color, national origin, sex (including pregnancy, childbirth, reproductive health decisions, or related medical conditions), sexual orientation, gender identity, gender expression, age, status as a protected veteran, status as an individual with a disability, genetic information, political views, or other applicable legally protected characteristics.
    - paragraph: OneImaging is committed to providing accommodations for qualified individuals with disabilities in our recruiting process. If you need assistance or an accommodation due to a disability, you may contact us at talent@oneimaging.com .
    - term: "Work Experience:"
    - definition
    - term: "Compensation:"
    - definition: Not disclosed
    - term: "Category:"
    - definition: Engineering
    - term: "Source:"
    - definition: Greenhouse
    - button "Auto Apply with CampusPe"
    - link "Apply on company site":
      - /url: https://job-boards.greenhouse.io/oneimaging/jobs/4018408009
```

# Test source

```ts
  14  |     const searchBtn = overviewPage.page.getByRole('button', { name: 'Search' }).first();
  15  |     await expect(searchBtn).toBeDisabled();
  16  | 
  17  |     await overviewPage.aiPromptInput.fill('   ');
  18  |     await expect(searchBtn).toBeDisabled();
  19  |   });
  20  | 
  21  |   test('JOB-02: Overview AI prompt executes read-only search and navigates to Jobs results', async ({
  22  |     overviewPage,
  23  |     jobsPage,
  24  |   }) => {
  25  |     await overviewPage.open();
  26  |     await overviewPage.expectLoaded();
  27  | 
  28  |     const apiResponsePromise = overviewPage.page.waitForResponse(
  29  |       (res) => res.url().includes('/api/jobs/live') && res.url().includes('q=')
  30  |     );
  31  | 
  32  |     await overviewPage.submitAiQuery('remote python internship');
  33  |     const apiResponse = await apiResponsePromise;
  34  |     expect(apiResponse.status()).toBe(200);
  35  | 
  36  |     await expect(overviewPage.page).toHaveURL(/section=discover/);
  37  |     await jobsPage.expectLoaded();
  38  |     await expect(jobsPage.clearAllButton).toBeVisible();
  39  |   });
  40  | 
  41  |   test('JOB-03: Jobs Type filter (Internship) updates count and enables Clear all', async ({
  42  |     jobsPage,
  43  |   }) => {
  44  |     await jobsPage.open();
  45  |     await jobsPage.expectLoaded();
  46  | 
  47  |     const initialBadge = await jobsPage.getJobCountBadgeText();
  48  |     const responsePromise = jobsPage.page.waitForResponse(
  49  |       (res) => res.url().includes('/api/jobs/live') && res.url().includes('type=Internship')
  50  |     );
  51  | 
  52  |     await jobsPage.selectJobType('Internship');
  53  |     const response = await responsePromise;
  54  |     expect(response.status()).toBe(200);
  55  | 
  56  |     await expect(jobsPage.clearAllButton).toBeVisible();
  57  |     const filteredBadge = await jobsPage.getJobCountBadgeText();
  58  |     expect(filteredBadge).not.toEqual(initialBadge);
  59  |   });
  60  | 
  61  |   test('JOB-04: Region toggle switches between India and Worldwide job pools', async ({
  62  |     jobsPage,
  63  |   }) => {
  64  |     await jobsPage.open();
  65  |     await jobsPage.expectLoaded();
  66  | 
  67  |     const worldwidePromise = jobsPage.page.waitForResponse(
  68  |       (res) => res.url().includes('/api/jobs/live') && res.url().includes('country=all')
  69  |     );
  70  |     await jobsPage.selectRegion('Worldwide');
  71  |     const worldwideResp = await worldwidePromise;
  72  |     expect(worldwideResp.status()).toBe(200);
  73  | 
  74  |     const indiaPromise = jobsPage.page.waitForResponse(
  75  |       (res) => res.url().includes('/api/jobs/live') && res.url().includes('country=india')
  76  |     );
  77  |     await jobsPage.selectRegion('India');
  78  |     const indiaResp = await indiaPromise;
  79  |     expect(indiaResp.status()).toBe(200);
  80  |   });
  81  | 
  82  |   test('JOB-05: Non-existent location filter renders zero-results empty state', async ({
  83  |     jobsPage,
  84  |   }) => {
  85  |     await jobsPage.open();
  86  |     await jobsPage.expectLoaded();
  87  | 
  88  |     const emptyPromise = jobsPage.page.waitForResponse(
  89  |       (res) => res.url().includes('/api/jobs/live') && res.url().includes('XyzInvalidCity999')
  90  |     );
  91  |     await jobsPage.filterByLocation('XyzInvalidCity999');
  92  |     const resp = await emptyPromise;
  93  |     expect(resp.status()).toBe(200);
  94  | 
  95  |     await expect(jobsPage.emptyStateHeading).toBeVisible();
  96  |     await expect(jobsPage.page.getByRole('button', { name: 'Clear filters' })).toBeVisible();
  97  |   });
  98  | 
  99  |   test('JOB-06: Pagination increments offset and Job Details drawer opens/closes non-destructively', async ({
  100 |     jobsPage,
  101 |   }) => {
  102 |     await jobsPage.open();
  103 |     await jobsPage.expectLoaded();
  104 | 
  105 |     const loadMorePromise = jobsPage.page.waitForResponse(
  106 |       (res) => res.url().includes('/api/jobs/live') && res.url().includes('offset=20')
  107 |     );
  108 |     await jobsPage.loadMoreButton.click();
  109 |     const loadMoreResp = await loadMorePromise;
  110 |     expect(loadMoreResp.status()).toBe(200);
  111 | 
  112 |     await jobsPage.openFirstJobDetails();
  113 |     await expect(jobsPage.page).toHaveURL(/job=/);
> 114 |     await expect(jobsPage.page.getByRole('heading', { name: 'Qualifications', level: 4 })).toBeVisible();
      |                                                                                            ^ Error: expect(locator).toBeVisible() failed
  115 |     await jobsPage.detailsCloseButton.click();
  116 |   });
  117 | });
  118 | 
```