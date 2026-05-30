# PlenerAI Goal Conditions

## Project Overview

PlenerAI is a planner app where users can talk with an AI agent to create, review, and manage plans through timelines, calendars, and persistent memory.

The app should help users plan everyday schedules by understanding their goals, asking follow-up questions when information is missing, calculating realistic timing such as preparation and travel time, and presenting the final plan in a clear visual format.

## Core Goal

Build an AI-powered planning assistant that can:

- Create short-term plans as a vertical time-based timeline.
- Save daily and long-term plans to a calendar.
- Remember user schedule data through calendar and storage features.
- Communicate with the user by voice.
- Ask clarifying questions when the agent does not know enough to make a reliable plan.
- Calculate movement time between places and include it in the schedule.

## Main User Experience

The user should be able to speak naturally to the agent and describe a planning problem.

Example:

> I need to get to Nampo Station by 3 PM. I also need to eat lunch at Yeondon Bolkatsu near Kyungsung University at 12 PM, and I need to shower. When should I start getting ready?

The agent should then:

1. Understand the required destination, arrival time, meal plan, and preparation task.
2. Identify missing information, such as the user's current location, shower duration, preferred travel method, or buffer time.
3. Ask the user follow-up questions for unknown details.
4. Calculate travel time between locations.
5. Build a realistic schedule in chronological order.
6. Display the result as a vertical timeline for short-term plans.
7. Save relevant daily or long-term plans to the calendar.

## Required Features

### Voice Interaction

- The user can talk with the AI agent using voice.
- The agent can receive planning requests through natural conversation.
- The agent can ask follow-up questions conversationally.

### Timeline Planning

- Short-term plans are shown in a vertical timeline.
- Timeline items are organized by time.
- The timeline should include preparation, travel, arrival, meals, and other user tasks.
- The timeline should make it easy to check what to do next.

### Calendar Planning

- Daily and long-term plans are saved to a calendar.
- Calendar data should be used as memory so the agent can understand the user's schedule context.
- Saved plans should be reusable in future conversations.

### Agent Memory

- The agent should remember useful everyday planning data through calendar and storage.
- The agent should use remembered data only when relevant to the current planning request.
- If remembered data is incomplete, outdated, or uncertain, the agent should ask the user before relying on it.

### Clarifying Questions

- The agent must not invent important missing details.
- When the agent does not know something required to make a reliable plan, it should ask the user.
- Examples of missing details include current location, transportation method, preparation duration, appointment flexibility, and preferred buffer time.

### Travel And Time Calculation

- The agent should calculate movement time between places when a plan involves multiple locations.
- The final plan should include both task duration and travel duration.
- The agent should work backward from fixed deadlines when needed.

## Planning Rules

- Fixed-time events must be treated as anchors.
- Travel time must be included between locations.
- Preparation time must be included before departure when relevant.
- The plan should include a reasonable buffer when timing is tight or uncertain.
- If multiple plans are possible, the agent should recommend the most realistic one.
- If the request cannot be planned reliably, the agent should explain what information is missing and ask for it.

## UI Conditions

- The first screen should focus on the actual planning experience, not a landing page.
- The short-term plan view should prioritize a clear vertical timeline.
- The calendar view should support daily and long-term plan storage.
- The user should be able to move naturally between conversation, timeline, and calendar.
- The interface should make upcoming tasks and times easy to scan.

## Success Criteria

The project is successful when a user can:

- Ask the agent a real-life planning question by voice.
- Answer follow-up questions when needed.
- Receive a realistic time-based plan.
- See short-term plans in a vertical timeline.
- Save daily or long-term plans in a calendar.
- Reuse saved schedule information in later planning conversations.
