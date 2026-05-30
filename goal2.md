# PlenerAI Goal 2 Conditions

## Goal Summary

Improve the existing PlenerAI project by adding Korean language support, fixing voice recognition, improving chat scrolling behavior, and connecting the project to GitHub.

## Required Changes

### Korean Language Support

- Add Korean language support to the app.
- The user interface should be usable in Korean.
- Chat and planning interactions should support Korean input and output.
- Korean text should render correctly without broken characters.
- If the app has language settings, Korean should be available as an option.

### Voice Recognition Fix

- Investigate why voice recognition is not working.
- Fix the voice input flow so the app can recognize spoken user input.
- Voice recognition should support Korean speech when possible.
- The app should show a clear state when voice recognition is listening, processing, unavailable, or failed.
- If browser or device permissions are required, the app should handle that clearly.

### Chat Scroll Behavior

- Modify the layout so only the chat message history area scrolls.
- The full page should not scroll unnecessarily during normal chat use.
- The input area should stay visible while reviewing chat history.
- New messages should remain easy to access.
- Long chat histories should not break the layout.

### GitHub Connection

- Connect the project to GitHub.
- Set up the repository so the project can be committed and pushed.
- Make sure the correct project files are included.
- Avoid committing unnecessary generated files, dependency folders, secret files, or local-only configuration.
- If a remote GitHub repository already exists, connect to it.
- If no remote repository exists, prepare the project so it is ready to connect to a new GitHub repository.

## Acceptance Criteria

The work is complete when:

- Korean text works correctly in the app.
- The main user-facing UI can be used in Korean.
- Voice recognition works or has a clear fallback/error state.
- Korean voice input is supported when the browser and device allow it.
- Only the chat history area scrolls while the chat input remains fixed and usable.
- The project is connected to GitHub or is clearly prepared for GitHub connection.
- The repository excludes unnecessary files and sensitive data.

## Implementation Notes

- Preserve the existing app structure and design direction.
- Keep changes focused on the requested improvements.
- Do not replace the whole app unless the existing structure makes the requested fixes impossible.
- Verify the changes locally after implementation.

