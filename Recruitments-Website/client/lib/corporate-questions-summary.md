# Corporate Domain Questions Summary

## Current Implementation

### 1st Year Students
1. **Group Comfort** (ID: `groupComfort`)
   - "If you're working with people you've just met, what's one thing you'd do to make the group comfortable?"

2. **Task Deadline Handling** (ID: `taskDeadlineHandling`)
   - "Suppose you're assigned a small task but realize you won't finish on time. How would you handle this?"

3. **Organization Example** (ID: `organizationExample`) - *Shared with 2nd years*
   - "Share an example of a time you managed/organized something (big or small). How did it go?"

4. **Cost Cutting Ideas** (ID: `costCuttingIdeas`) - *Shared with 2nd years*
   - "Suggest 2 cost-cutting ideas for a college event without compromising quality."

### 2nd Year Students
1. **Guest Cancellation Crisis** (ID: `guestCancellationCrisis`)
   - "The Guest cancels one hour before a planned and paid event. How would you handle this crisis?"

2. **Sponsorship Pitch** (ID: `sponsorshipPitch`)
   - "Suppose we are planning a hackathon and need funds. What 2–3 points would you highlight while pitching to a sponsor?"

3. **Organization Example** (ID: `organizationExample`) - *Shared with 1st years*
   - "Share an example of a time you managed/organized something (big or small). How did it go?"

4. **Cost Cutting Ideas** (ID: `costCuttingIdeas`) - *Shared with 1st years*
   - "Suggest 2 cost-cutting ideas for a college event without compromising quality."

## Technical Implementation
- Questions are filtered based on `showForYears` property
- Questions 3 & 4 have `showForYears: [1, 2]` (shown to both years)
- Questions 1 & 2 are year-specific with `showForYears: [1]` or `showForYears: [2]`
- Dynamic filtering ensures only relevant questions appear based on selected year

## Fixed Issues
✅ Removed duplicate name/email fields in corporate page
✅ Added proper question filtering logic
✅ Integrated with new dynamic review system
✅ Questions match exactly with provided requirements