# spec.md: WHAT we are building

## Goal
A simple clinic token system where patients get numbers, wait to be called, and clinic staff can call the next patient.

## Features
- Book a token (name, phone)
- Cancel a token
- Call the next patient
- Show all tokens with their status: waiting, called or cancelled

## Rules
- R1: A booking needs a name and a phone number. Tokens start at 1 and go up by 1.
- R2: One phone number cannot have two waiting tokens. After being called or cancelled, the patient can book again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count. Called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled number is never used again.
- R5: "Call next" picks the lowest waiting token and marks it called.
- R6: If something is refused, or nobody is waiting, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.
R8: Token numbers must remain unique and in increasing order. Once a token number is assigned, it can never be reused, even if the patient cancels their booking.

## Edge cases
- Same phone creating two waiting tokens (R2 violation)
- Cancelling a called or cancelled token (R4 violation)
- Booking when daily limit reached (R3)
- "Call next" with no waiting tokens
- Empty name or phone booking attempts

## Not included
- Login, SMS, automatic new day. This version is for one day only.

## Change log
- Version 1: first version