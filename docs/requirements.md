
# Heartly – System Requirements

## 1. Functional Requirements

Functional requirements describe the main services and operations provided by Heartly.

| ID | Requirement |
|---|---|
| FR01 | The system shall allow users to enter personal preferences and interests. |
| FR02 | The system shall generate personalized letters using an AI model. |
| FR03 | The system shall allow users to select the occasion and tone of a letter. |
| FR04 | The system shall allow users to edit and regenerate generated letters. |
| FR05 | The system shall generate date ideas based on user preferences. |
| FR06 | The system shall consider the user's specified budget when suggesting activities. |
| FR07 | The system shall recommend real-world locations based on the user's location and preferences. |
| FR08 | The system shall display recommended locations on an interactive map. |
| FR09 | The system shall generate suggested date itineraries. |
| FR10 | The system shall rank activities using a machine learning recommendation system. |
| FR11 | The system shall allow users to save and retrieve generated letters and date plans. |
| FR12 | The system shall allow users to provide feedback on recommendations. |

## 2. Non-Functional Requirements

Non-functional requirements describe the quality and performance expectations of the application.

| ID | Requirement |
|---|---|
| NFR01 | Usability: The application shall provide a simple and user-friendly interface. |
| NFR02 | Performance: The system shall generate responses within a reasonable amount of time. |
| NFR03 | Security: The application shall protect user data and prevent unauthorized access. |
| NFR04 | Privacy: The system shall avoid collecting unnecessary personal information. |
| NFR05 | Reliability: The application shall handle errors without unexpectedly crashing. |
| NFR06 | Maintainability: The system shall use a modular structure that makes future updates easier. |
| NFR07 | Compatibility: The application shall work on modern web browsers. |
| NFR08 | Cost Efficiency: The system shall prioritize free and open-source technologies. |

## 3. System Constraints

- The application will initially run locally on the developer's computer.
- The AI language model will use Ollama.
- The backend will use Python and FastAPI.
- The frontend will use React.
- SQLite will be used for initial data storage.
- OpenStreetMap services will support location-based features.
- The project will prioritize free tools and services.
