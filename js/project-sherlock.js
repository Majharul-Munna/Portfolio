window.projectDetailsData = window.projectDetailsData || {};
window.projectDetailsData["Sherlock - AI Face Search"] = {
  tag: "Android",
  meta: [["Role", "SQA Engineer"], ["Platform", "Android"], ["Devices", "Samsung Galaxy A55 5G, Redmi Note 12 Pro"], ["OS", "Android 16, Android 14"]],
  desc: "Manual testing of main user flows across several Android versions and screen sizes.",
  points: [
    "Application Testing: Tested Sherlock - AI Face Search, covering image-based face searching, Gallery image uploads, URL-based image searches, clipboard paste functionality, onboarding, splash screens, search history, subscription management, and credit purchase features.",
    "Test Planning: Analyzed application requirements, user flows, and feature specifications to identify test scenarios and prepare structured test plans covering image search workflows, subscription lifecycle, credit management, purchase validation, multi-device synchronization, and UI compatibility.",
    "Test Case Design: Designed manual test cases using positive, negative, boundary-value, and scenario-based approaches to validate image uploads, URL inputs, clipboard interactions, repeated button taps, subscription conditions, credit allocation, and application reopening scenarios.",
    "Image Search Feature Testing: Tested image uploads from Gallery, image URL-based searches, clipboard paste functionality, and search execution. Validated image rendering, original image dimensions, cropping behavior, loading animations, search initiation, and search screen transitions.",
    "Subscription & Credit Management Testing: Tested weekly and monthly subscription purchases, purchase status validation, subscription expiration, renewal, credit purchases, credit balance resets, free-user purchase restrictions, and subscription purchase screen visibility.",
    "UI/UX Testing: Performed UI testing across Splash, Onboarding, Home, Image Search, Loading, Subscription, and History screens. Identified issues related to splash video rendering, onboarding slider videos, image cropping, missing loading text, black screen transitions, and dark mode text visibility.",
    "Data Persistence & Multi-Device Synchronization Testing: Verified subscription status synchronization across multiple devices, credit balance updates after subscription renewal, and search history persistence after application closure, reopening, and subscription expiration.",
    "Compatibility & Device-Specific Testing: Performed cross-device testing on Samsung Galaxy A55 5G and Redmi Note 12 Pro 5G to identify device-specific issues involving screen aspect ratios, splash video rendering, onboarding video playback, image scaling, and UI responsiveness.",
    "Bug Reporting & Documentation: Identified and documented 15 distinct bug scenarios during testing, preparing structured Jira-ready reports with bug titles, descriptions, reproducible steps, actual results, expected results, and environment details. Reported issues involving application crashes, potential search-history data loss, subscription validation, credit management, image rendering, and UI inconsistencies.",
    "Testing Methodologies: Performed Functional Testing, UI/UX Testing, Regression Testing, Exploratory Testing, Smoke Testing, Negative Testing, Boundary Testing, Compatibility Testing, Cross-Device Testing, Subscription Testing, Data Persistence Testing, and Edge Case Testing."
  ]
};
