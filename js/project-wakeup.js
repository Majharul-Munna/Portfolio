window.projectDetailsData = window.projectDetailsData || {};
window.projectDetailsData["WakeUp: Alarm Clock"] = {
  tag: "Android",
  meta: [["Role", "SQA Engineer"], ["Platforms", "Android"], ["Devices", "Samsung Galaxy A55 5G, POCO F1 & Redmi Note 12 Pro"], ["OS", "Android 16, Android 10, Android 14 "]],
  desc: "Tested the alarm and mission flows, plus UI, API and in-app purchase checks.",
  points: [
    "Application Testing: Tested WakeUp: Alarm Clock, covering Alarm Creation, Alarm Editing, Alarm Deletion, Ringtone Selection, Volume Control, Video Alarms, Snooze, Mute During Mission, Mission Management, Subscription, Onboarding, Permissions, and Settings across Android and iOS platforms.",
    "Test Planning: Analyzed application requirements, Figma designs, user flows, and feature specifications to identify test scenarios and prepare structured test plans covering alarm scheduling, background execution, mission completion, audio behavior, subscription management, and permission handling.",
    "Test Case Design: Designed test cases using positive, negative, boundary-value, and scenario-based approaches to validate alarm scheduling, ringtone selection, snooze functionality, mute duration, mission navigation, device interactions, and different application states.",
    "Alarm & Mission Testing: Tested alarm functionality across different scenarios, including alarm triggering, snoozing, muting, mission navigation, mission completion, and alarm sound resumption. Validated alarm behavior when minimizing the app, clearing it from recent apps, locking and unlocking the device, and interacting with hardware buttons.",
    "Background Execution & Audio Testing: Evaluated alarm reliability under different application lifecycle conditions, including foreground, background, minimized, and cleared states. Identified issues related to alarm sound interruptions, default ringtone playback, snooze behavior, mute duration, and background execution.",
    "Subscription & Purchase Testing: Tested subscription package screens, Pro user access, subscription status synchronization, Apple account logout scenarios, and unexpected subscription screen appearances during active alarms.",
    "UI/UX & Design Testing: Performed UI testing across onboarding, alarm settings, mission guides, subscription screens, and iPad layouts. Identified issues related to Figma inconsistencies, dark mode, text colors, image sizing, scrolling behavior, button placement, and touch interaction areas.",
    "Cross-Platform & Compatibility Testing: Tested the application across multiple iOS and Android devices, including iPhone 16e, iPad, Samsung Galaxy A55, and POCO F1, identifying device-specific issues involving alarm reliability, audio playback, background execution, and responsive layouts.",
    "Bug Reporting & Documentation: Identified and documented numerous distinct bug scenarios during testing, preparing structured Jira-ready reports with bug titles, descriptions, reproducible steps, expected results, actual results, and environment details. Critical defects included alarm sound failures and alarm triggering issues under specific background and device conditions.",
    "Testing Methodologies: Performed Functional Testing, UI/UX Testing, Regression Testing, Smoke Testing, Exploratory Testing, Negative Testing, Boundary Testing, Compatibility Testing, Background Execution Testing, Audio Testing, Subscription Testing, and Cross-Device Testing."
  ]
};
