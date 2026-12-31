# TaskHub

TaskHub is a cross-platform mobile application for recording and organizing student tasks. Built with Expo and React Native, it provides a simple dashboard for viewing assignments, a dedicated form for adding task details, and a profile area for storing student information and a profile image.

The application is designed as a lightweight, local-first mobile tool. Tasks and profile data are persisted directly on the device, so the core features do not require a backend server or internet account.

## Table of Contents

- [Features](#features)
- [Application Screens](#application-screens)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [How Data Is Stored](#how-data-is-stored)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [Permissions](#permissions)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Author](#author)

## Features

### Task Management

- View all saved tasks on the Dashboard.
- Add a module code or subject and a task description.
- Validate required fields before saving.
- Display an empty-state message when no tasks have been added.
- Return to the dashboard automatically after a task is saved.
- Reload the task list whenever the Dashboard receives focus.
- Generate a unique task identifier using the device's current timestamp.

### Notifications

- Configure an Expo notification handler for foreground notifications.
- Schedule a local notification immediately after a task is saved.
- Display a task-related reminder that includes the module code or subject.

### Student Profile

- Enter and save a student's name and student ID.
- Load previously saved profile information when the Profile screen opens.
- Select an image from the device photo library.
- Request media-library permission before opening the image picker.
- Crop profile images to a square before saving.
- Use a default avatar when no custom image is selected.

### Local Data Management

- Persist all application data locally with `@react-native-async-storage/async-storage`.
- Save tasks as a JSON array.
- Save student profile details as a JSON object.
- Clear all locally saved TaskHub data from the Profile screen.

### Navigation and Interface

- Use Expo Router's file-based routing.
- Present task creation as a modal screen.
- Provide bottom-tab navigation for Dashboard and Profile.
- Use the Expo vector icon package for tab icons.
- Apply mobile-focused layouts and custom styles with React Native `StyleSheet`.

## Application Screens

### Dashboard

The Dashboard is the application's main task view. It loads the `tasks` value from AsyncStorage and displays each stored task in a card containing:

- The module code or subject
- The task name or description

It also provides an **Add New Task** button that opens the task creation modal.

### Add New Task

The Add New Task screen contains two text fields:

- **Task Name:** Used as the module code or subject in the current implementation.
- **Task Description:** Used as the task details in the current implementation.

The screen shows an alert if either field is empty. After validation, it retrieves existing tasks, appends a new task, saves the updated array, schedules an immediate notification, and closes the modal.

### Profile

The Profile screen allows the user to:

- View or change a profile image
- Enter a student name
- Enter a student ID
- Save profile details
- Clear all TaskHub data stored locally

The profile image is optional and is loaded from the selected device URI on the next app screen visit.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Expo SDK 58 | React Native application tooling and native runtime |
| React 19 | UI components and application state |
| React Native 0.88 | Cross-platform mobile interface |
| Expo Router | File-based navigation and routing |
| TypeScript | Static application typing |
| AsyncStorage | Persistent local key-value data |
| Expo Notifications | Local in-app notifications |
| Expo Image Picker | Selecting and cropping profile images |
| Expo Vector Icons | Dashboard and profile tab icons |

## Project Structure

```text
TaskHub/
|-- app.json                    # Expo application configuration
|-- assets/                     # Icons, splash screen, and image assets
|-- package.json                # Dependencies and npm scripts
|-- README.md                   # Project documentation
|-- src/
|   |-- app/
|   |   |-- _layout.tsx         # Root stack and notification configuration
|   |   |-- add-task.tsx        # Task creation modal
|   |   `-- (tabs)/             # Bottom-tab screens
|   |       |-- _layout.tsx     # Tab navigation configuration
|   |       |-- index.tsx       # Dashboard and task list
|   |       `-- profile.tsx     # Student profile and data management
|   `-- components/             # Optional reusable components
`-- scripts/
    `-- reset-project.js        # Starter-project reset script
```

## How Data Is Stored

TaskHub uses AsyncStorage with two main keys.

### `tasks`

The task collection is stored as a JSON array:

```json
[
  {
    "id": "1735689600000",
    "moduleCode": "Mobile Application Development",
    "taskName": "Complete the README documentation"
  }
]
```

Although the UI labels are currently **Task Name** and **Task Description**, the stored fields are `moduleCode` and `taskName`.

### `studentProfile`

The profile is stored as a JSON object:

```json
{
  "name": "Pahasara Rajapakse",
  "id": "CS/2020/001",
  "imageUri": "file:///data/user/0/host.exp.exponent/cache/..."
}
```

Selecting **Clear All Tasks** calls `AsyncStorage.clear()` and removes all TaskHub local key/value data, including tasks and profile information.

## Getting Started

### Prerequisites

Install the following tools:

- [Node.js](https://nodejs.org/)
- npm
- Expo Go or a compatible Android/iOS development environment

Optional packages can be tested using:

```bash
npx expo-doctor
```

### Installation

1. Open a terminal in the project directory.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Expo development server:

   ```bash
   npm start
   ```

## Running the Application

After starting the development server, you can choose a platform from the Expo terminal menu:

- Press `a` to open the app in an Android emulator.
- Press `i` to open the app in an iOS simulator on macOS.
- Press `w` to open the app in a web browser.
- Scan the displayed QR code with Expo Go on a physical device.

You can also start a platform directly:

```bash
npm run android
npm run ios
npm run web
```

> The iOS command requires a macOS environment with the necessary iOS tooling.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Start the app on an Android device or emulator |
| `npm run ios` | Start the app on an iOS simulator |
| `npm run web` | Start the app in a web browser |
| `npm run lint` | Run Expo's ESLint checks |
| `npm run reset-project` | Run the project's starter reset script |

Recommended verification commands:

```bash
npx expo lint
npx tsc --noEmit
npx expo-doctor
```

## Permissions

The application requests permission to access the device photo library when the user taps the profile image. If permission is denied, the app displays an alert instead of opening the image picker.

Notification support is configured in the root layout, but notification behavior can vary by platform and device settings.

## Limitations

- Data is stored only on the current device.
- There is no account system or cloud synchronization.
- Clearing app storage or reinstalling the app can remove saved data.
- Tasks cannot currently be edited or deleted individually.
- The Dashboard does not display task completion status or due dates.
- There is no task search or category filter.
- Profile image URIs may depend on temporary device storage.
- Task data is stored in a single JSON array rather than a database.
- The UI does not currently include confirmation before clearing all data.

## Future Improvements

- Add task editing and individual task deletion.
- Introduce task completion status.
- Add due dates, reminders, priorities, and categories.
- Replace display labels with consistent task fields.
- Add task search and filtering.
- Provide a confirmation dialog before clearing local data.
- Add cloud backup and cross-device synchronization.
- Add automated tests for storage, navigation, and forms.
- Improve reusable components and centralized theme styles.
- Add offline-ready synchronization with a remote database.

## Author

TaskHub was developed as part of Mobile Application Development 07.
