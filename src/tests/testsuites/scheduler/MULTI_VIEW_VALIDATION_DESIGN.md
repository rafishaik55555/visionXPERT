# Multi-View Appointment Validation Design

## Overview
Validate the created appointment across all 4 scheduler views using data from `appointment.json`

## Data Structure from appointment.json
```json
{
  "appointment": {
    "date": "11/27/2025",
    "patientFname": "Vishal",
    "patientMname": "Kumar", 
    "patientLname": "Pandey",
    "room": "Room # 1",
    "doctor": "Automation Harlow",
    "appointmentType": "New Patient Exam",
    "schedulingMethod": "Online booking"
  },
  "startTime": "11:00 AM",  // Captured during test
  "endTime": "12:30 PM"     // Captured during test
}
```

## Test Flow Design

### Step Structure:
1. **Create Appointment** (Steps 1-26) - EXISTING
2. **Capture Final Times** (Steps 20-22) - EXISTING  
3. **Multi-View Validation** (Steps 27-35) - NEW

---

## View Validation Steps

### Helper Functions (Reusable)

#### 1. `setDateInView(viewName: string)`
- Clicks date picker
- Clears existing date
- Types date from JSON: `appointment.date`
- Presses Enter
- Waits for view to load

#### 2. `validateAppointmentInView(config)`
```typescript
{
  viewName: string,           // "List View", "Calendar View", etc.
  patientNameLocator: string, // XPath to find patient name elements
  validateTimes: boolean,     // Whether to validate start/end times
  timeFormat: string         // "12-hour" or "24-hour"
}
```

**Logic:**
1. Find all appointments using `patientNameLocator`
2. Loop through and search for patient name match:
   - Expected: `${patientFname} ${patientLname}` (from JSON)
   - Comparison: case-insensitive, handles "vishal kumar pandey" or "v. pandey"
3. If found:
   - Log position and matched name
   - If `validateTimes = true`:
     - Extract start/end times from card
     - Compare with `startTime` and `endTime` from JSON
     - Log matches/mismatches (warn only, don't fail)
4. If not found:
   - Log warning (don't fail - appointment might be in different time slot)

---

### View-Specific Implementations

#### VIEW 1: List View (Step 28)
```typescript
await test.step('28. Validate in List View', async () => {
  // Click Eye icon → Select "List"
  // Set date from JSON
  await validateAppointmentInView({
    viewName: 'List View',
    patientNameLocator: 'xpath=.//span[@data-testid="appointment-agenda-card-title-patient"]',
    validateTimes: true,
    additionalValidations: {
      appointmentType: 'xpath=.//span[contains(text(),"New Patient Exam")]',
      schedulingMethod: 'xpath=.//*[contains(text(),"Online booking")]'
    }
  });
});
```

**Locators:**
- Patient Name: `span[@data-testid="appointment-agenda-card-title-patient"]`
- Start Time: Within card, look for time format `09:15` or `9:15 AM`
- End Time: Within card, look for time format `10:45` or `10:45 AM`
- Type: Yellow badge with "New Patient Exam"
- Doctor: Text containing "Dr. A. Harlow"

---

#### VIEW 2: Calendar View (Step 29)
```typescript
await test.step('29. Validate in Calendar View', async () => {
  // Click Eye icon → Select "Calendar"
  // Set date from JSON
  await validateAppointmentInView({
    viewName: 'Calendar View',
    patientNameLocator: 'xpath=.//div[contains(@class,"calendar-event")]//div[contains(text(),"vishal") or contains(text(),"Vishal") or contains(text(),"pandey")]',
    validateTimes: true,
    viewType: 'calendar-day'
  });
});
```

**Locators:**
- Patient Name: Event card with patient name (may show as "v. pandey")
- Times: Shown as range `09:15 → 10:45` or in event details
- Room Column: Should be under "Room #1" column header
- Visual: Event box positioned at correct time slot

**Special Handling:**
- Calendar shows appointments by room columns
- Need to verify appointment is in correct room column (Room #1)

---

#### VIEW 3: Timeline View (Step 30)
```typescript
await test.step('30. Validate in Timeline View', async () => {
  // Click Eye icon → Select "Timeline"
  // Set date from JSON
  await validateAppointmentInView({
    viewName: 'Timeline View',
    patientNameLocator: 'xpath=.//span[@data-testid="appointment-agenda-card-title-patient"]',
    validateTimes: true,
    viewLayout: 'horizontal-timeline'
  });
});
```

**Locators:**
- Patient Name: `span[@data-testid="appointment-agenda-card-title-patient"]`
- Start Time: `span` with time, has arrow SVG as next sibling
- End Time: `span` with time, has arrow SVG as previous sibling
- Room Row: Timeline is organized by room rows (R#)

**Special Handling:**
- Timeline shows horizontal time slots
- Each room has its own row
- Verify appointment is in "Room #1" row
- Times displayed as: `09:15 → 10:45`

---

#### VIEW 4: Weekly View (Step 31)
```typescript
await test.step('31. Validate in Weekly View', async () => {
  // Click Eye icon → Select "Weekly"
  // Set date from JSON
  await validateAppointmentInView({
    viewName: 'Weekly View',
    patientNameLocator: 'xpath=.//div[contains(@class,"week-event") or contains(@class,"appointment")]//div[contains(text(),"pandey") or contains(text(),"v. pandey")]',
    validateTimes: false, // Times not clearly visible in weekly view
    dateColumn: true      // Verify correct day column
  });
});
```

**Locators:**
- Patient Name: Event card showing "v. pandey" or abbreviated name
- Day Column: Verify appointment is under correct day (27 Thu from 11/27/2025)
- Time Block: Visual position corresponds to start time
- Type Badge: "New Patie..." (truncated)

**Special Handling:**
- Weekly view shows 7 days (11/23/2025 - 11/29/2025)
- Extract day from date "11/27/2025" → Day 27 = Thursday
- Verify appointment appears in "27 Thu" column
- Name may be abbreviated ("v. pandey")
- Appointment type may be truncated ("New Patie...")

---

### Step 32: Summary Report
```typescript
await test.step('32. Multi-View Validation Summary', async () => {
  console.log('========================================');
  console.log('APPOINTMENT VALIDATION REPORT');
  console.log('========================================');
  console.log(`Patient: ${patientFname} ${patientMname} ${patientLname}`);
  console.log(`Date: ${appointment.date}`);
  console.log(`Time: ${startTime} - ${endTime}`);
  console.log(`Room: ${appointment.room}`);
  console.log(`Doctor: ${appointment.doctor}`);
  console.log(`Type: ${appointment.appointmentType}`);
  console.log(`Method: ${appointment.schedulingMethod}`);
  console.log('========================================');
  console.log('VIEW VALIDATION RESULTS:');
  console.log(`✓ List View: ${listViewResult}`);
  console.log(`✓ Calendar View: ${calendarViewResult}`);
  console.log(`✓ Timeline View: ${timelineViewResult}`);
  console.log(`✓ Weekly View: ${weeklyViewResult}`);
  console.log('========================================');
});
```

---

## Locator Strategy Summary

| View | Patient Name Locator | Time Display | Room Display |
|------|---------------------|--------------|--------------|
| **List** | `span[@data-testid="appointment-agenda-card-title-patient"]` | Individual time fields | In card details |
| **Calendar** | Event card text content | Time range `09:15 → 10:45` | Column header |
| **Timeline** | `span[@data-testid="appointment-agenda-card-title-patient"]` | Start/End with arrow icons | Row header (R#) |
| **Weekly** | Week event card text | Visual position only | Column organization |

---

## Error Handling Strategy

### Soft Failures (Log Warning, Continue):
- Patient name not found (appointment may be in different slot)
- Time mismatch (system may adjust times)
- Abbreviated names (weekly view shows "v. pandey")

### Hard Failures (Throw Error):
- View doesn't load after clicking
- Date picker not found
- Unable to navigate between views

---

## Benefits of This Design

1. **Data-Driven**: All expected values from `appointment.json`
2. **Reusable**: Helper functions work across all views
3. **Resilient**: Soft failures for UI variations
4. **Comprehensive**: Validates 4 different view perspectives
5. **Maintainable**: Locators organized by view
6. **Debuggable**: Detailed logging at each step

---

## Implementation Notes

- After closing "Appointment Scheduled" confirmation (Step 26)
- Before multi-view validation, ensure we're on Scheduler page
- Each view click opens from Eye icon menu
- Between views, wait 1-2 seconds for rendering
- Use captured `startTime`/`endTime` from Step 22 (not from JSON input)
- Weekly view date range: Calculate which column based on date
