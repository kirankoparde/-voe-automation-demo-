// ============================================================
// VOE DEMO - COMPREHENSIVE DUMMY DATA LAYER
// Simulates Workday, BOE/PeopleSoft, Onbase, and request data
// ============================================================

const DATA = {
  // ---- EMPLOYEES (unified view from multiple systems) ----
  employees: [
    {
      id: "EMP-10234",
      ssn: "***-**-4532",
      ssnLast4: "4532",
      firstName: "Maria",
      lastName: "Gonzalez",
      dob: "1985-03-14",
      hireDate: "2018-06-15",
      terminationDate: null,
      status: "Active",
      department: "Finance",
      jobTitle: "Senior Financial Analyst",
      salary: 92000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Robert Chen",
      location: "Minneapolis, MN",
      workdayId: "WD-88321",
      boeId: null,
      peopleSoftId: null,
      dataSource: "Workday",
      lastUpdated: "2026-03-01"
    },
    {
      id: "EMP-07891",
      ssn: "***-**-7823",
      ssnLast4: "7823",
      firstName: "James",
      lastName: "Thompson",
      dob: "1978-11-22",
      hireDate: "2010-02-01",
      terminationDate: "2023-08-15",
      status: "Terminated",
      department: "IT Services",
      jobTitle: "Systems Administrator",
      salary: 78500,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Lisa Park",
      location: "Eden Prairie, MN",
      workdayId: "WD-44210",
      boeId: "BOE-23415",
      peopleSoftId: "PS-90213",
      dataSource: "Workday + BOE/PeopleSoft",
      lastUpdated: "2023-08-15"
    },
    {
      id: "EMP-03456",
      ssn: "***-**-1199",
      ssnLast4: "1199",
      firstName: "Patricia",
      lastName: "Williams",
      dob: "1972-07-08",
      hireDate: "2005-09-12",
      terminationDate: "2017-03-30",
      status: "Terminated",
      department: "Human Resources",
      jobTitle: "HR Coordinator",
      salary: 62000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Sandra Mitchell",
      location: "Minnetonka, MN",
      workdayId: null,
      boeId: "BOE-11287",
      peopleSoftId: "PS-45672",
      dataSource: "BOE/PeopleSoft",
      lastUpdated: "2017-03-30"
    },
    {
      id: "EMP-15678",
      ssn: "***-**-3345",
      ssnLast4: "3345",
      firstName: "David",
      lastName: "Kim",
      dob: "1990-01-25",
      hireDate: "2021-03-22",
      terminationDate: null,
      status: "Active",
      department: "Engineering",
      jobTitle: "Software Engineer II",
      salary: 105000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Kiran Patel",
      location: "Remote - CA",
      workdayId: "WD-99102",
      boeId: null,
      peopleSoftId: null,
      dataSource: "Workday",
      lastUpdated: "2026-02-15"
    },
    {
      id: "EMP-05234",
      ssn: "***-**-8876",
      ssnLast4: "8876",
      firstName: "Susan",
      lastName: "Anderson",
      dob: "1968-12-03",
      hireDate: "2002-01-14",
      terminationDate: "2019-06-28",
      status: "Terminated",
      department: "Claims Processing",
      jobTitle: "Claims Specialist III",
      salary: 71000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Michael Torres",
      location: "Plymouth, MN",
      workdayId: "WD-33019",
      boeId: "BOE-08734",
      peopleSoftId: "PS-33298",
      dataSource: "Workday + BOE/PeopleSoft",
      lastUpdated: "2019-06-28"
    },
    {
      id: "EMP-19001",
      ssn: "***-**-5521",
      ssnLast4: "5521",
      firstName: "Robert",
      lastName: "Chen",
      dob: "1982-05-17",
      hireDate: "2019-11-04",
      terminationDate: null,
      status: "Active",
      department: "Finance",
      jobTitle: "Finance Director",
      salary: 135000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Jennifer Walsh",
      location: "Minneapolis, MN",
      workdayId: "WD-77501",
      boeId: null,
      peopleSoftId: null,
      dataSource: "Workday",
      lastUpdated: "2026-01-20"
    },
    {
      id: "EMP-02199",
      ssn: "***-**-6643",
      ssnLast4: "6643",
      firstName: "Angela",
      lastName: "Martinez",
      dob: "1975-09-30",
      hireDate: "2008-04-07",
      terminationDate: "2016-12-15",
      status: "Terminated",
      department: "Member Services",
      jobTitle: "Member Services Rep",
      salary: 45000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "John Bradley",
      location: "St. Paul, MN",
      workdayId: null,
      boeId: "BOE-05519",
      peopleSoftId: "PS-21107",
      dataSource: "BOE/PeopleSoft",
      lastUpdated: "2016-12-15"
    },
    {
      id: "EMP-22345",
      ssn: "***-**-9912",
      ssnLast4: "9912",
      firstName: "Michael",
      lastName: "Johnson",
      dob: "1988-08-19",
      hireDate: "2022-07-11",
      terminationDate: null,
      status: "Active",
      department: "Data Analytics",
      jobTitle: "Data Scientist",
      salary: 115000,
      payFrequency: "Bi-Weekly",
      employmentType: "Full-Time",
      manager: "Sarah Liu",
      location: "Minneapolis, MN",
      workdayId: "WD-10234",
      boeId: null,
      peopleSoftId: null,
      dataSource: "Workday",
      lastUpdated: "2026-02-28"
    }
  ],

  // ---- Onbase Documents (scanned documents, faxes, correspondence) ----
  onbaseDocuments: [
    { docId: "ONB-40021", employeeId: "EMP-07891", type: "Offer Letter", date: "2010-01-15", source: "Onbase" },
    { docId: "ONB-40022", employeeId: "EMP-07891", type: "W-4 Form", date: "2010-02-01", source: "Onbase" },
    { docId: "ONB-40023", employeeId: "EMP-07891", type: "Termination Letter", date: "2023-08-10", source: "Onbase" },
    { docId: "ONB-30015", employeeId: "EMP-03456", type: "Offer Letter", date: "2005-08-20", source: "Onbase" },
    { docId: "ONB-30016", employeeId: "EMP-03456", type: "Performance Review", date: "2015-12-01", source: "Onbase" },
    { docId: "ONB-30017", employeeId: "EMP-03456", type: "Termination Letter", date: "2017-03-15", source: "Onbase" },
    { docId: "ONB-50001", employeeId: "EMP-05234", type: "Offer Letter", date: "2001-12-20", source: "Onbase" },
    { docId: "ONB-50002", employeeId: "EMP-05234", type: "Promotion Letter", date: "2012-06-01", source: "Onbase" },
    { docId: "ONB-20010", employeeId: "EMP-02199", type: "Offer Letter", date: "2008-03-15", source: "Onbase" },
    { docId: "ONB-20011", employeeId: "EMP-02199", type: "W-4 Form", date: "2008-04-07", source: "Onbase" },
    { docId: "ONB-10001", employeeId: "EMP-10234", type: "Offer Letter", date: "2018-05-20", source: "Onbase" },
  ],

  // ---- VOE REQUESTS ----
  requests: [
    {
      id: "VOE-2026-0342",
      trackingId: "TRK-A7F3B2",
      employeeId: "EMP-10234",
      employeeName: "Maria Gonzalez",
      employeeSsnLast4: "4532",
      requestorName: "Wells Fargo Home Mortgage",
      requestorType: "Bank",
      requestorEmail: "voe.requests@wellsfargo.com",
      requestorFax: "1-866-555-0142",
      requestorPhone: "1-800-555-0198",
      channel: "Email",
      receivedDate: "2026-03-07T09:15:00",
      dueDate: "2026-03-12",
      status: "In Progress",
      priority: "High",
      verificationType: "Employment + Income",
      assignedTo: "Sarah Miller",
      assignmentGroup: "VOE Team A",
      autoReplyStatus: "Sent",
      autoReplySentAt: "2026-03-07T09:16:00",
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-07T09:16:00", author: "System", text: "Auto-reply acknowledgment sent to requestor." },
        { date: "2026-03-07T10:30:00", author: "Sarah Miller", text: "Employee found in Workday. Pulling current employment data." },
        { date: "2026-03-07T14:00:00", author: "Sarah Miller", text: "Income verification requires last 2 years. Checking pay stubs." }
      ],
      workflowStep: 3,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: {
        employeeName: "Maria Gonzalez",
        ssn: "***-**-4532",
        requestType: "Employment + Income Verification",
        loanType: "Mortgage",
        requestorCompany: "Wells Fargo"
      },
      pdfAttachment: true
    },
    {
      id: "VOE-2026-0343",
      trackingId: "TRK-B9D1E4",
      employeeId: "EMP-10234",
      employeeName: "Maria Gonzalez",
      employeeSsnLast4: "4532",
      requestorName: "Wells Fargo Home Mortgage",
      requestorType: "Bank",
      requestorEmail: "voe.followup@wellsfargo.com",
      requestorFax: "1-866-555-0142",
      requestorPhone: "1-800-555-0198",
      channel: "Fax",
      receivedDate: "2026-03-08T14:22:00",
      dueDate: "2026-03-13",
      status: "Duplicate Detected",
      priority: "Medium",
      verificationType: "Employment + Income",
      assignedTo: null,
      assignmentGroup: "VOE Team A",
      autoReplyStatus: "Pending - Duplicate",
      autoReplySentAt: null,
      duplicateOf: "VOE-2026-0342",
      isDuplicate: true,
      duplicateScore: 94,
      notes: [
        { date: "2026-03-08T14:23:00", author: "System", text: "Duplicate detected (94% match) with VOE-2026-0342. Same employee, same requestor." },
        { date: "2026-03-08T14:23:00", author: "AI Agent", text: "Matched on: Employee SSN (exact), Requestor (Wells Fargo), Request Type (Emp+Income). Likely follow-up fax for pending email request." }
      ],
      workflowStep: 1,
      workflowSteps: ["Received", "Duplicate Review", "Merge/Close"],
      extractedData: {
        employeeName: "Maria Gonzalez",
        ssn: "***-**-4532",
        requestType: "Employment & Income",
        loanType: "Home Mortgage",
        requestorCompany: "Wells Fargo"
      },
      pdfAttachment: true
    },
    {
      id: "VOE-2026-0338",
      trackingId: "TRK-C2F8A1",
      employeeId: "EMP-07891",
      employeeName: "James Thompson",
      employeeSsnLast4: "7823",
      requestorName: "US Bank - Personal Lending",
      requestorType: "Bank",
      requestorEmail: "employment.verify@usbank.com",
      requestorFax: null,
      requestorPhone: "1-800-555-0267",
      channel: "Self-Service Portal",
      receivedDate: "2026-03-05T11:30:00",
      dueDate: "2026-03-10",
      status: "Pending - Multi-System",
      priority: "High",
      verificationType: "Employment Only",
      assignedTo: "Tom Richards",
      assignmentGroup: "VOE Team B",
      autoReplyStatus: "Sent",
      autoReplySentAt: "2026-03-05T11:31:00",
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-05T11:31:00", author: "System", text: "Auto-reply acknowledgment sent." },
        { date: "2026-03-05T13:00:00", author: "Tom Richards", text: "Employee has records in both Workday and BOE/PeopleSoft. Hired 2010, terminated 2023." },
        { date: "2026-03-06T09:00:00", author: "Tom Richards", text: "Need to cross-reference BOE for historical title changes. Workday only has last position." },
        { date: "2026-03-07T11:00:00", author: "Tom Richards", text: "Waiting on BOE system access - VPN timeout issue. Escalated to IT." }
      ],
      workflowStep: 2,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: null,
      pdfAttachment: false
    },
    {
      id: "VOE-2026-0335",
      trackingId: "TRK-D5G2K7",
      employeeId: "EMP-03456",
      employeeName: "Patricia Williams",
      employeeSsnLast4: "1199",
      requestorName: "Bremer Bank",
      requestorType: "Credit Union",
      requestorEmail: "verifications@bremerbank.com",
      requestorFax: "1-651-555-0189",
      requestorPhone: "1-651-555-0190",
      channel: "Fax",
      receivedDate: "2026-03-03T16:45:00",
      dueDate: "2026-03-08",
      status: "Overdue",
      priority: "Critical",
      verificationType: "Employment + Income",
      assignedTo: "Sarah Miller",
      assignmentGroup: "VOE Team A",
      autoReplyStatus: "Sent",
      autoReplySentAt: "2026-03-04T08:00:00",
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-04T08:00:00", author: "System", text: "Auto-reply sent (delayed - fax processed next business day)." },
        { date: "2026-03-04T10:00:00", author: "Sarah Miller", text: "Employee terminated 2017. Records only in BOE/PeopleSoft - no Workday record." },
        { date: "2026-03-05T14:00:00", author: "Sarah Miller", text: "BOE system slow today. Retrieved partial data - missing salary history pre-2012." },
        { date: "2026-03-06T09:30:00", author: "Sarah Miller", text: "Checking PeopleSoft for older salary records. System requires separate login." },
        { date: "2026-03-07T16:00:00", author: "Sarah Miller", text: "Found salary history in PeopleSoft. Compiling verification form." },
        { date: "2026-03-08T10:00:00", author: "System", text: "Request is now OVERDUE. Due date was 2026-03-08." }
      ],
      workflowStep: 3,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: {
        employeeName: "Patricia Williams",
        ssn: "***-**-1199",
        requestType: "Employment + Income Verification",
        loanType: "Auto Loan",
        requestorCompany: "Bremer Bank"
      },
      pdfAttachment: true
    },
    {
      id: "VOE-2026-0339",
      trackingId: "TRK-E1H9M3",
      employeeId: "EMP-03456",
      employeeName: "Patricia Williams",
      employeeSsnLast4: "1199",
      requestorName: "Bremer Bank",
      requestorType: "Credit Union",
      requestorEmail: "verifications@bremerbank.com",
      requestorFax: "1-651-555-0189",
      requestorPhone: "1-651-555-0190",
      channel: "Email",
      receivedDate: "2026-03-06T08:10:00",
      dueDate: "2026-03-11",
      status: "Duplicate Detected",
      priority: "Low",
      verificationType: "Employment + Income",
      assignedTo: null,
      assignmentGroup: "VOE Team A",
      autoReplyStatus: "Sent - Duplicate Notice",
      autoReplySentAt: "2026-03-06T08:11:00",
      duplicateOf: "VOE-2026-0335",
      isDuplicate: true,
      duplicateScore: 97,
      notes: [
        { date: "2026-03-06T08:11:00", author: "System", text: "Duplicate detected (97% match). Auto-reply sent with existing tracking ID TRK-D5G2K7." },
        { date: "2026-03-06T08:11:00", author: "AI Agent", text: "Follow-up from Bremer Bank for Patricia Williams. Original request VOE-2026-0335 still in progress." }
      ],
      workflowStep: 1,
      workflowSteps: ["Received", "Duplicate Review", "Merge/Close"],
      extractedData: {
        employeeName: "Patricia Williams",
        ssn: "***-**-1199",
        requestType: "Employment and Income",
        loanType: "Auto Loan",
        requestorCompany: "Bremer Bank"
      },
      pdfAttachment: true
    },
    {
      id: "VOE-2026-0340",
      trackingId: "TRK-F4J6N8",
      employeeId: "EMP-15678",
      employeeName: "David Kim",
      employeeSsnLast4: "3345",
      requestorName: "Rocket Mortgage",
      requestorType: "Bank",
      requestorEmail: "voe@rocketmortgage.com",
      requestorFax: null,
      requestorPhone: "1-800-555-0321",
      channel: "Self-Service Portal",
      receivedDate: "2026-03-06T10:00:00",
      dueDate: "2026-03-11",
      status: "Completed",
      priority: "Medium",
      verificationType: "Employment Only",
      assignedTo: "Tom Richards",
      assignmentGroup: "VOE Team B",
      autoReplyStatus: "Sent",
      autoReplySentAt: "2026-03-06T10:01:00",
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-06T10:01:00", author: "System", text: "Auto-reply acknowledgment sent." },
        { date: "2026-03-06T10:30:00", author: "AI Agent", text: "Employee found in Workday (active). Auto-populated verification form." },
        { date: "2026-03-06T11:00:00", author: "Tom Richards", text: "Reviewed AI-populated form. All data correct. Approved." },
        { date: "2026-03-06T11:15:00", author: "System", text: "Verification sent to Rocket Mortgage via portal." }
      ],
      workflowStep: 5,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: null,
      pdfAttachment: false
    },
    {
      id: "VOE-2026-0341",
      trackingId: "TRK-G7K2P5",
      employeeId: "EMP-05234",
      employeeName: "Susan Anderson",
      employeeSsnLast4: "8876",
      requestorName: "Affinity Plus Credit Union",
      requestorType: "Credit Union",
      requestorEmail: "hr.verify@affinityplus.org",
      requestorFax: "1-651-555-0234",
      requestorPhone: "1-651-555-0235",
      channel: "Email",
      receivedDate: "2026-03-06T15:30:00",
      dueDate: "2026-03-11",
      status: "In Progress",
      priority: "Medium",
      verificationType: "Employment + Income",
      assignedTo: "Sarah Miller",
      assignmentGroup: "VOE Team A",
      autoReplyStatus: "Sent",
      autoReplySentAt: "2026-03-06T15:31:00",
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-06T15:31:00", author: "System", text: "Auto-reply acknowledgment sent." },
        { date: "2026-03-07T09:00:00", author: "Sarah Miller", text: "Employee has records in Workday (partial) and BOE/PeopleSoft (full history)." },
        { date: "2026-03-07T10:30:00", author: "AI Agent", text: "Auto-retrieved data from both systems. Workday has term date, BOE has full employment history 2002-2019." },
        { date: "2026-03-08T09:00:00", author: "Sarah Miller", text: "Compiling income data across systems. Salary changes span both BOE and Workday eras." }
      ],
      workflowStep: 3,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: {
        employeeName: "Susan Anderson",
        ssn: "***-**-8876",
        requestType: "Employment + Income Verification",
        loanType: "Personal Loan",
        requestorCompany: "Affinity Plus Credit Union"
      },
      pdfAttachment: true
    },
    {
      id: "VOE-2026-0344",
      trackingId: "TRK-H8L4Q9",
      employeeId: "EMP-19001",
      employeeName: "Robert Chen",
      employeeSsnLast4: "5521",
      requestorName: "Chase Mortgage",
      requestorType: "Bank",
      requestorEmail: "verify@chase.com",
      requestorFax: null,
      requestorPhone: "1-800-555-0445",
      channel: "Email",
      receivedDate: "2026-03-09T08:30:00",
      dueDate: "2026-03-14",
      status: "New",
      priority: "Medium",
      verificationType: "Employment + Income",
      assignedTo: null,
      assignmentGroup: "Unassigned",
      autoReplyStatus: "Sent",
      autoReplySentAt: "2026-03-09T08:31:00",
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-09T08:31:00", author: "System", text: "Auto-reply acknowledgment sent to requestor." }
      ],
      workflowStep: 1,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: {
        employeeName: "Robert Chen",
        ssn: "***-**-5521",
        requestType: "Employment + Income",
        loanType: "Mortgage Refinance",
        requestorCompany: "Chase"
      },
      pdfAttachment: true
    },
    {
      id: "VOE-2026-0345",
      trackingId: "TRK-I2M6R1",
      employeeId: "EMP-22345",
      employeeName: "Michael Johnson",
      employeeSsnLast4: "9912",
      requestorName: "Wings Financial Credit Union",
      requestorType: "Credit Union",
      requestorEmail: "empverify@wingsfinancial.com",
      requestorFax: "1-952-555-0178",
      requestorPhone: "1-952-555-0179",
      channel: "Fax",
      receivedDate: "2026-03-09T10:15:00",
      dueDate: "2026-03-14",
      status: "New",
      priority: "Medium",
      verificationType: "Employment Only",
      assignedTo: null,
      assignmentGroup: "Unassigned",
      autoReplyStatus: "Pending",
      autoReplySentAt: null,
      duplicateOf: null,
      isDuplicate: false,
      duplicateScore: 0,
      notes: [
        { date: "2026-03-09T10:15:00", author: "System", text: "Fax received and digitized. Pending PDF extraction." }
      ],
      workflowStep: 0,
      workflowSteps: ["Received", "Acknowledged", "Data Retrieval", "Verification Form", "Review", "Sent to Requestor"],
      extractedData: null,
      pdfAttachment: true
    }
  ],

  // ---- SYSTEM DATA SOURCES (for the multi-system view) ----
  systemSources: {
    workday: {
      name: "Workday",
      type: "Primary HRIS",
      dataRange: "2018 - Present",
      status: "Online",
      fields: ["Current Employment Status", "Job Title", "Department", "Salary", "Hire Date", "Manager", "Location", "Pay Frequency"],
      avgResponseTime: "0.8s"
    },
    boe: {
      name: "BOE (Back Office Environment)",
      type: "Legacy HRIS",
      dataRange: "2000 - 2018",
      status: "Online",
      fields: ["Historical Employment", "Job Title History", "Department History", "Salary History", "Hire/Term Dates"],
      avgResponseTime: "3.2s"
    },
    peopleSoft: {
      name: "PeopleSoft",
      type: "Legacy HRIS",
      dataRange: "1995 - 2015",
      status: "Online - Degraded",
      fields: ["Historical Employment", "Salary History", "Benefits History", "Position History"],
      avgResponseTime: "5.1s"
    },
    onbase: {
      name: "Onbase",
      type: "Document Management",
      dataRange: "1998 - Present",
      status: "Online",
      fields: ["Offer Letters", "W-4 Forms", "Termination Letters", "Performance Reviews", "Promotion Letters", "Scanned Correspondence"],
      avgResponseTime: "1.5s"
    }
  },

  // ---- METRICS DATA ----
  metrics: {
    today: {
      totalRequests: 4,
      newRequests: 2,
      inProgress: 3,
      completed: 1,
      overdue: 1,
      duplicatesDetected: 2,
      avgProcessingHours: 18.5,
      autoRepliesSent: 8,
      aiAutoPopulated: 3
    },
    thisWeek: {
      totalRequests: 10,
      newRequests: 2,
      inProgress: 3,
      completed: 3,
      overdue: 1,
      duplicatesDetected: 2,
      avgProcessingHours: 22.3,
      autoRepliesSent: 10,
      aiAutoPopulated: 5
    },
    thisMonth: {
      totalRequests: 47,
      newRequests: 2,
      inProgress: 3,
      completed: 38,
      overdue: 1,
      duplicatesDetected: 8,
      avgProcessingHours: 19.8,
      autoRepliesSent: 47,
      aiAutoPopulated: 31
    },
    channelBreakdown: { email: 45, fax: 30, portal: 25 },
    requestorTypeBreakdown: { bank: 55, creditUnion: 30, other: 15 },
    verificationTypeBreakdown: { employmentOnly: 35, employmentIncome: 60, incomeOnly: 5 },
    systemHitRate: { workdayOnly: 40, boeOnly: 20, both: 30, peopleSoft: 10 },
    weeklyTrend: [
      { week: "Feb 3", count: 38 },
      { week: "Feb 10", count: 42 },
      { week: "Feb 17", count: 35 },
      { week: "Feb 24", count: 44 },
      { week: "Mar 3", count: 47 },
      { week: "Mar 9", count: 10 }
    ],
    topRequestors: [
      { name: "Wells Fargo", count: 12 },
      { name: "US Bank", count: 9 },
      { name: "Bremer Bank", count: 7 },
      { name: "Wings Financial CU", count: 6 },
      { name: "Affinity Plus CU", count: 5 },
      { name: "Chase", count: 4 },
      { name: "Rocket Mortgage", count: 4 }
    ]
  },

  // ---- AUTO-REPLY TEMPLATES ----
  autoReplyTemplates: {
    acknowledgment: {
      subject: "VOE Request Received - Tracking ID: {{trackingId}}",
      body: `Dear {{requestorName}},

Thank you for your Verification of Employment request. We have received your request and it has been assigned tracking ID: {{trackingId}}.

Employee: {{employeeName}}
Request Type: {{verificationType}}
Estimated Completion: {{dueDate}}

You can check the status of your request using the tracking ID above on our self-service portal.

If you have already submitted this request, please reference the tracking ID above to avoid duplicate submissions.

Best regards,
Employment Verification Team`
    },
    duplicateNotice: {
      subject: "Duplicate Request Detected - Tracking ID: {{originalTrackingId}}",
      body: `Dear {{requestorName}},

We have received your recent verification request for {{employeeName}}. Our records indicate this appears to be a duplicate of an existing request.

Original Tracking ID: {{originalTrackingId}}
Original Request Date: {{originalDate}}
Current Status: {{originalStatus}}

Please use the tracking ID above to check status. A new request is not needed.

Best regards,
Employment Verification Team`
    },
    completed: {
      subject: "VOE Request Completed - Tracking ID: {{trackingId}}",
      body: `Dear {{requestorName}},

Your Verification of Employment request for {{employeeName}} has been completed and is attached to this email.

Tracking ID: {{trackingId}}
Completed Date: {{completedDate}}

Please contact us if you need any corrections or additional information.

Best regards,
Employment Verification Team`
    }
  },

  // ---- WORKFLOW TEMPLATES ----
  workflows: {
    standard: {
      name: "Standard VOE (Active Employee - Workday Only)",
      avgTime: "4 hours",
      steps: [
        { step: 1, name: "Receive & Log", auto: true, desc: "Request received, logged, tracking ID assigned" },
        { step: 2, name: "Auto-Acknowledge", auto: true, desc: "Auto-reply sent to requestor with tracking ID" },
        { step: 3, name: "Employee Lookup", auto: true, desc: "AI searches Workday by SSN/Name" },
        { step: 4, name: "Auto-Populate Form", auto: true, desc: "AI fills verification form from Workday data" },
        { step: 5, name: "Human Review", auto: false, desc: "Analyst reviews auto-populated form for accuracy" },
        { step: 6, name: "Send to Requestor", auto: false, desc: "Analyst sends completed form via email/fax/portal" }
      ]
    },
    multiSystem: {
      name: "Multi-System VOE (Historical Employee)",
      avgTime: "24 hours",
      steps: [
        { step: 1, name: "Receive & Log", auto: true, desc: "Request received, logged, tracking ID assigned" },
        { step: 2, name: "Auto-Acknowledge", auto: true, desc: "Auto-reply sent to requestor" },
        { step: 3, name: "Employee Lookup - Workday", auto: true, desc: "AI searches Workday" },
        { step: 4, name: "Employee Lookup - BOE", auto: true, desc: "AI searches BOE for historical data" },
        { step: 5, name: "Employee Lookup - PeopleSoft", auto: true, desc: "AI searches PeopleSoft if needed" },
        { step: 6, name: "Document Retrieval - Onbase", auto: true, desc: "AI retrieves relevant documents" },
        { step: 7, name: "Data Consolidation", auto: true, desc: "AI merges data from all sources" },
        { step: 8, name: "Auto-Populate Form", auto: true, desc: "AI fills form with consolidated data" },
        { step: 9, name: "Human Review & Gap Fill", auto: false, desc: "Analyst reviews, fills gaps, resolves conflicts" },
        { step: 10, name: "Send to Requestor", auto: false, desc: "Analyst sends completed form" }
      ]
    },
    duplicate: {
      name: "Duplicate Request Handling",
      avgTime: "5 minutes",
      steps: [
        { step: 1, name: "Receive & Log", auto: true, desc: "Request received and logged" },
        { step: 2, name: "Duplicate Detection", auto: true, desc: "AI identifies match with existing request" },
        { step: 3, name: "Auto-Reply", auto: true, desc: "Send duplicate notice with original tracking ID" },
        { step: 4, name: "Link & Close", auto: true, desc: "Link to original request and close" }
      ]
    }
  },

  // ---- TEAM MEMBERS ----
  team: [
    { name: "Sarah Miller", role: "VOE Analyst", group: "VOE Team A", activeRequests: 3, completedToday: 1 },
    { name: "Tom Richards", role: "VOE Analyst", group: "VOE Team B", activeRequests: 2, completedToday: 2 },
    { name: "Jennifer Walsh", role: "VOE Supervisor", group: "Management", activeRequests: 0, completedToday: 0 },
    { name: "Amy Chen", role: "VOE Analyst", group: "VOE Team A", activeRequests: 0, completedToday: 3 },
    { name: "Marcus Brown", role: "VOE Analyst", group: "VOE Team B", activeRequests: 1, completedToday: 2 }
  ]
};
