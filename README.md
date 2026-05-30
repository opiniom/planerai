# PlenerAI

PlenerAI is a local planning assistant prototype.

Run it with:

```bat
run.bat
```

Then open:

```text
http://localhost:4173
```

For AI planning, create a local `.env` file:

```text
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-5.2
```

Implemented goal features:

- OpenAI Responses API planning through a local Node proxy that reads the API key from the sibling `goal.md` file.
- Korean and English UI language support.
- Korean and English chat/planning output support.
- Korean speech recognition when the browser supports `SpeechRecognition`.
- Clear voice states for idle, listening, processing, unavailable, and failed.
- Voice input through the browser `SpeechRecognition` API when available.
- Spoken follow-up prompts through `speechSynthesis` when available.
- Clarifying questions for missing destination, arrival time, starting location, travel mode, preparation duration, and unknown travel estimates.
- Backward time planning from fixed arrival and meal anchors.
- Preparation, travel, meal, arrival, and buffer blocks shown as a vertical timeline.
- Calendar storage for saved daily plans using `localStorage`.
- Persistent memory for usual starting location, preparation duration, travel mode, buffer minutes, and saved plans.

The API key is not embedded in frontend code. Keep `.env` and any goal files containing secrets private.
