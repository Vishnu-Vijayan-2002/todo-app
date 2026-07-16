# Application Features

## CRUD operations
The application fully supports Create, Read, Update, and Delete (CRUD) operations for tasks.
- **Create**: Users can add a new task with a title, optional description, and optional due date.
- **Read**: Users can view a list of all tasks. 
- **Update**: Users can seamlessly edit existing tasks (title, description, and due date) via an intuitive inline editing interface. Clicking the checkbox instantly toggles the completion status via an optimistic UI update.
- **Delete**: Users can permanently remove tasks from the system.

## Search
A real-time search bar is provided at the top of the task list. 
- As the user types, the list instantly filters down to display only tasks whose title or description matches the search query. 
- The search is case-insensitive for maximum convenience.

## Filter
Users can toggle between three specific views using the filter buttons located next to the search bar:
- **All**: Displays every task in the system regardless of status.
- **Active**: Displays only tasks that are currently uncompleted.
- **Completed**: Displays only tasks that have been successfully marked as completed.
- *Note: Filtering can be combined simultaneously with searching.*

## Responsive design
The entire application is fully responsive, built using Tailwind CSS utility classes.
- The layout smoothly scales from wide desktop monitors down to small mobile screens.
- Input fields, flexbox layouts, and grids dynamically adjust their widths and stacking orders to prevent overflow and ensure touch targets remain accessible on mobile devices.

## Todo details page
To fulfill the Multiple Page Application (MPA) requirement, clicking the "View Full Details" link on any task navigates the user to a dedicated second page (`/todo?id=123`).
- This page isolates a single task and fetches its detailed information directly from the backend via the `id` query parameter.
- It displays the full task description, formatted due date, priority (if applicable), and completion status in an expanded, focused view.
- A "Back to Tasks" button is provided for easy navigation back to the main list.
