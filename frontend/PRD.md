---
title: Product Requirements Document
app: flying-iguana-spin
created: 2025-11-13T18:24:34.866Z
version: 1
source: Deep Mode PRD Generation
---

# PRODUCT REQUIREMENTS DOCUMENT

## EXECUTIVE SUMMARY

**Product Vision:** Emma Advisor is a college preparation guidance platform that provides personalized college matching and application management for families. The platform creates emotional clarity through AI-powered conversations, rich media college exploration, and a structured "Family HQ" command center that serves both parents (the buyers) and students (the users) with role-appropriate experiences.

**Core Purpose:** Solve the anxiety, confusion, and information overload that families face during the college preparation journey by providing personalized guidance, emotional fit-based college matching, and a clear monthly roadmap.

**Target Users:**
- **Primary Buyer:** Parents of high school students (primarily juniors) seeking clarity, structure, and control over their child's college preparation process
- **Primary User:** High school students (primarily juniors) seeking colleges that match their identity, interests, and "vibe"

**Key Features:**
- Conversational AI onboarding (Emma chat) - Communication entity
- Personalized college matching with rich media - User-Generated Content entity
- Family HQ command center with five modules - Configuration entity
- Soul Scan identity profiling - User-Generated Content entity
- Monetization paywall with preview/unlock flow - System entity
- Dual-role experience (parent vs student views) - Configuration entity

**Complexity Assessment:** Moderate
- **State Management:** Local (front-end prototype with dummy data)
- **External Integrations:** 0 (prototype phase - no real integrations)
- **Business Logic:** Moderate (role-based access, paywall logic, personalization rules)
- **Data Synchronization:** None (static dummy data)

**MVP Success Metrics:**
- Users can complete parent onboarding and see personalized college matches
- Users can view blurred Family HQ preview and understand value proposition
- Users can simulate payment flow and unlock full Family HQ
- Students can complete onboarding after parent upgrade
- All five Family HQ modules display with appropriate dummy data

## 1. USERS & PERSONAS

**Primary Persona: The Anxious Parent (Sarah)**
- **Context:** Parent of a high school junior, feeling overwhelmed by college preparation process, wants to ensure child makes the right choice
- **Goals:** 
  - Gain clarity and structure for the college prep journey
  - Find colleges where child will thrive emotionally and academically
  - Maintain visibility and control over the process
  - Optimize outcomes (acceptance, career prospects, cost)
- **Needs:**
  - Reassurance that they're on the right track
  - Clear monthly action items
  - Personalized college recommendations with rationale
  - Visibility into student's progress and peer comparisons

**Secondary Persona: The Identity-Seeking Student (Alex)**
- **Context:** High school junior trying to figure out where they belong, wants authentic college experience information
- **Goals:**
  - Find colleges that match their personality and interests
  - Understand themselves better (identity, strengths, learning style)
  - Get guidance without feeling pressured
  - See authentic student perspectives on colleges
- **Needs:**
  - Vibe-based college matching (not just stats)
  - Rich media content (videos, student testimonials)
  - Self-discovery tools (Soul Scan)
  - Teen-friendly communication style

## 2. FUNCTIONAL REQUIREMENTS

### 2.1 User-Requested Features (All are Priority 0)

**FR-001: Parent Account Creation and Onboarding**
- **Description:** Multi-step account creation flow for parents including phone verification, account details, and child information collection
- **Entity Type:** System/Configuration
- **User Benefit:** Secure account setup with immediate path to value
- **Primary User:** Parent (Sarah)
- **Lifecycle Operations:**
  - **Create:** Register with phone number, verify code, enter account details, add child information
  - **View:** View account profile and linked children
  - **Edit:** Update account information, add/edit child profiles
  - **Delete:** Account deletion option (with data export)
  - **Additional:** Phone verification, multi-child support
- **Acceptance Criteria:**
  - [ ] Given valid phone number, when parent enters it, then verification code is sent
  - [ ] Given valid verification code, when parent enters it, then account creation form appears
  - [ ] Given complete account details, when parent submits, then account is created
  - [ ] Given account created, when parent adds child info, then child profile is linked to account
  - [ ] Parent can add multiple children with "Save & Add Another Child" option
  - [ ] After child info submission, parent is immediately dropped into Emma chat

**FR-002: Parent Conversational Onboarding (Emma Chat)**
- **Description:** Scripted AI chat conversation that collects parent priorities, student strengths, academic profile, and family values to enable personalized matching
- **Entity Type:** Communication
- **User Benefit:** Natural, anxiety-reducing way to provide information; feels personalized and supportive
- **Primary User:** Parent (Sarah)
- **Lifecycle Operations:**
  - **Create:** Initiate chat conversation upon account creation
  - **View:** View chat history and responses
  - **Edit:** Not allowed (conversation is linear, but can restart)
  - **Additional:** Save responses to inform matching logic
- **Acceptance Criteria:**
  - [ ] Given parent completes account creation, when entering app, then Emma chat begins with greeting message
  - [ ] Given parent responds to anxiety question, when submitted, then Emma reflects and asks about student strengths
  - [ ] Given parent selects academic profile, when submitted, then Emma asks about family priorities
  - [ ] Given parent selects priority, when submitted, then Emma transitions to college match preview
  - [ ] Chat follows exact script provided in requirements
  - [ ] All parent responses are captured for match personalization

**FR-003: Light College Match in Chat (Aha Moment #1)**
- **Description:** Display 2-3 personalized college cards within chat interface with rich media links, emotional taglines, and fit reasons
- **Entity Type:** User-Generated Content (saved colleges)
- **User Benefit:** Immediate value demonstration; emotional connection to colleges; rich media exploration
- **Primary User:** Parent (Sarah) and Student (Alex)
- **Lifecycle Operations:**
  - **Create:** System generates matches based on onboarding responses
  - **View:** View college cards with all details and rich media
  - **Edit:** Not applicable (matches are system-generated)
  - **Delete:** Not applicable (but can save/unsave)
  - **List/Search:** View list of matched colleges
  - **Additional:** Save to favorites (heart icon), access rich media links
- **Acceptance Criteria:**
  - [ ] Given parent completes priority question, when Emma transitions, then 2-3 college cards appear in chat
  - [ ] Each college card displays: name, acceptance rate, tuition, emotional tagline, fit reason
  - [ ] Each college card includes rich media links: YouTube tour, TikTok POV, student testimonial
  - [ ] Parent can click heart icon to save colleges (dummy action for prototype)
  - [ ] Rich media links are clickable (dummy links for prototype)
  - [ ] Fit reasons are personalized based on parent's stated priorities

**FR-004: Family HQ Preview (Blurred/Locked) (Aha Moment #2)**
- **Description:** Preview screen showing all five Family HQ modules in blurred/locked state to demonstrate platform value before paywall
- **Entity Type:** Configuration
- **User Benefit:** Clear visualization of full platform value; creates desire to unlock
- **Primary User:** Parent (Sarah)
- **Lifecycle Operations:**
  - **Create:** System generates preview after light match
  - **View:** View blurred preview of all five modules
  - **Edit:** Not applicable (preview is static)
  - **Delete:** Not applicable
  - **Additional:** Unlock via payment
- **Acceptance Criteria:**
  - [ ] Given parent sees light match, when Emma offers HQ preview, then parent can click "See Family HQ Preview"
  - [ ] Given parent clicks preview CTA, when HQ loads, then all five modules appear blurred/locked
  - [ ] Secret Formula module shows as blurred
  - [ ] College Match Maker module shows as blurred
  - [ ] Soul Scan module shows as blurred
  - [ ] Support Circle module shows as blurred
  - [ ] Insider Tips Ticker is visible (not blurred) as teaser
  - [ ] Bottom of screen shows "Unlock Your Family HQ + Invite Your Student" CTA

**FR-005: Monetization Paywall**
- **Description:** Dedicated payment screen showing premium features and upgrade CTA (simulated for prototype)
- **Entity Type:** System
- **User Benefit:** Clear value proposition; transparent pricing; path to full access
- **Primary User:** Parent (Sarah)
- **Lifecycle Operations:**
  - **Create:** Display paywall when parent attempts to unlock HQ
  - **View:** View feature list and pricing
  - **Edit:** Not applicable
  - **Delete:** Not applicable
  - **Additional:** Simulate payment success
- **Acceptance Criteria:**
  - [ ] Given parent clicks unlock CTA, when paywall loads, then feature list and upgrade button appear
  - [ ] Paywall displays headline: "Unlock Emma Advisor Premium"
  - [ ] Paywall lists all premium features: full matching, student invite, roadmap, Soul Scan, Support Circle, unlimited chat
  - [ ] Paywall shows "Upgrade to Continue" CTA button
  - [ ] Given parent clicks upgrade button, when clicked, then simulated success message appears
  - [ ] After simulated payment, parent sees "Your Family HQ is now unlocked" confirmation
  - [ ] After unlock, "Invite Student" button appears

**FR-006: Student Invitation System**
- **Description:** Parent can invite student via email or shareable link; student receives invitation and can join platform
- **Entity Type:** Communication
- **User Benefit:** Seamless family linking; student onboarding only after parent payment
- **Primary User:** Parent (Sarah) invites, Student (Alex) receives
- **Lifecycle Operations:**
  - **Create:** Parent generates invitation via email or link
  - **View:** Student views invitation message
  - **Edit:** Not applicable
  - **Delete:** Not applicable (but could revoke invitation in future)
  - **Additional:** Track invitation status
- **Acceptance Criteria:**
  - [ ] Given parent unlocks HQ, when invite screen appears, then parent can enter student email or copy invite link
  - [ ] Given parent enters email, when submitted, then invitation is sent (simulated)
  - [ ] Given parent copies link, when copied, then link is available to share
  - [ ] Student receives invitation with subject: "Your parent invited you to Emma Advisor"
  - [ ] Invitation includes value proposition and "Join Emma" CTA
  - [ ] Given student clicks invitation link, when loaded, then student signup flow begins

**FR-007: Student Account Creation**
- **Description:** Student creates account via invitation link with account details and verification
- **Entity Type:** System/Configuration
- **User Benefit:** Secure student account linked to parent's family
- **Primary User:** Student (Alex)
- **Lifecycle Operations:**
  - **Create:** Register via invitation link with account details and verification
  - **View:** View account profile
  - **Edit:** Update account information
  - **Delete:** Account deletion option (with parent notification)
  - **Additional:** Email/phone verification, automatic linking to parent account
- **Acceptance Criteria:**
  - [ ] Given student clicks invitation, when landing page loads, then "Join Emma" CTA appears
  - [ ] Given student clicks join, when account form loads, then fields for first name, last name, email, password appear
  - [ ] Given student submits account details, when submitted, then verification code is sent
  - [ ] Given student enters valid code, when verified, then account is created and linked to parent
  - [ ] After verification, student is dropped into Emma chat onboarding

**FR-008: Student Conversational Onboarding (Emma Chat)**
- **Description:** Teen-friendly scripted chat conversation collecting student interests, activities, and vibe preferences for personalized matching
- **Entity Type:** Communication
- **User Benefit:** Low-friction, authentic way to share preferences; feels personalized and non-judgmental
- **Primary User:** Student (Alex)
- **Lifecycle Operations:**
  - **Create:** Initiate chat conversation upon account verification
  - **View:** View chat history and responses
  - **Edit:** Not allowed (conversation is linear)
  - **Additional:** Save responses to inform matching logic
- **Acceptance Criteria:**
  - [ ] Given student verifies account, when entering app, then Emma chat begins with welcome message
  - [ ] Given student responds to class question, when submitted, then Emma asks about activities
  - [ ] Given student responds to activities, when submitted, then Emma asks about campus vibe preference
  - [ ] Given student selects vibe, when submitted, then Emma transitions to college match
  - [ ] Chat follows exact student script provided in requirements
  - [ ] Tone is warm, upbeat, and teen-friendly throughout
  - [ ] All student responses are captured for match personalization

**FR-009: Student Light College Match in Chat**
- **Description:** Display 2-3 personalized college cards for student with teen-friendly language and rich media
- **Entity Type:** User-Generated Content (saved colleges)
- **User Benefit:** Vibe-based matching; authentic student perspectives; rich media exploration
- **Primary User:** Student (Alex)
- **Lifecycle Operations:**
  - **Create:** System generates matches based on student onboarding responses
  - **View:** View college cards with teen-friendly descriptions and rich media
  - **Edit:** Not applicable (matches are system-generated)
  - **Delete:** Not applicable
  - **List/Search:** View list of matched colleges
  - **Additional:** Save to favorites, access rich media
- **Acceptance Criteria:**
  - [ ] Given student completes vibe question, when Emma transitions, then 2-3 college cards appear
  - [ ] Each card displays: name, acceptance rate, tuition, emotional tagline, fit reason in teen-friendly tone
  - [ ] Fit reasons use language like "Good for curious thinkers," "Lots of outdoorsy, chill people"
  - [ ] Each card includes rich media: campus tour (YouTube), day in the life (TikTok), student POV (testimonial)
  - [ ] Student can save colleges (dummy action)
  - [ ] After match, Emma invites student to Soul Scan and HQ

**FR-010: Family HQ - Secret Formula Module**
- **Description:** Personalized monthly roadmap showing 3-4 key focus items for the current month
- **Entity Type:** Configuration
- **User Benefit:** Clarity and structure; reduces anxiety; provides actionable next steps
- **Primary User:** Parent (Sarah) and Student (Alex)
- **Lifecycle Operations:**
  - **Create:** System generates monthly focus items based on student profile and timeline
  - **View:** View current month's focus items
  - **Edit:** Not applicable (system-generated, but could mark complete in future)
  - **Delete:** Not applicable
  - **List/Search:** View past and upcoming months
  - **Additional:** Mark items as complete, view progress
- **Acceptance Criteria:**
  - [ ] Given user accesses Family HQ, when viewing Secret Formula, then 3-4 focus items appear
  - [ ] Each focus item shows: title, description, priority level
  - [ ] Focus items are personalized based on student's year and profile
  - [ ] Parent view shows "Secret Formula" label
  - [ ] Student view shows "Your Formula" label
  - [ ] Module displays with dummy data for prototype

**FR-011: Family HQ - College Match Maker Module**
- **Description:** Expanded college matching with rich media, detailed fit reasons, and filtering capabilities
- **Entity Type:** User-Generated Content
- **User Benefit:** Deep exploration of college options; emotional and practical fit assessment; rich media immersion
- **Primary User:** Parent (Sarah) and Student (Alex)
- **Lifecycle Operations:**
  - **Create:** System generates comprehensive match list
  - **View:** View all matched colleges with full details
  - **Edit:** Not applicable (system-generated)
  - **Delete:** Not applicable
  - **List/Search:** Filter by criteria (acceptance rate, location, size, vibe)
  - **Additional:** Save favorites, access rich media, compare colleges
- **Acceptance Criteria:**
  - [ ] Given user accesses Family HQ, when viewing College Match Maker, then full list of matched colleges appears
  - [ ] Each college shows: name, acceptance rate, tuition, tagline, detailed fit reason
  - [ ] Each college includes rich media: YouTube tour, TikTok POV, student testimonial
  - [ ] Users can filter colleges by acceptance rate, location, size, vibe
  - [ ] Users can save colleges to favorites
  - [ ] Parent view emphasizes outcomes and optimization
  - [ ] Student view emphasizes belonging and vibe fit

**FR-012: Family HQ - Soul Scan Module**
- **Description:** AI-powered identity profiling tool that produces personality traits, learning style, motivations, and career vibes through scripted chat
- **Entity Type:** User-Generated Content
- **User Benefit:** Self-discovery; deeper personalization; trust building; identity clarity
- **Primary User:** Student (Alex) primarily, Parent (Sarah) can view results
- **Lifecycle Operations:**
  - **Create:** Student completes Soul