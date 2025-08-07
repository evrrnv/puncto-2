import { ReactNode } from 'react';

export interface AppRoute {
  key: string; // Unique identifier for the route
  path: string; // The URL path of the route
  title: string; // The title of the route (used for navigation, etc.)
  section?: string; // Section or module this route belongs to (e.g., 'user-settings')
  element: ReactNode; // The component to render for this route
  icon?: ReactNode; // Optional icon for navigation or UI
  groups?: string[]; // Groups of users allowed to access this route (e.g., ['admin', 'employee'])
  navigation?: boolean; // Whether this route should be included in navigation
  level?: number; // The nesting level of this route (useful for navigation depth)
  indented?: boolean; // Whether the route should be indented in UI (e.g., for nested routes)
  isWithParam?: boolean; // Whether the route contains dynamic parameters (e.g., /settings/:id)
  children?: Record<string, AppRoute>; // Nested routes for this route, using a dictionary for flexibility
  disabled?: boolean; // Whether this route (and its children) should be disabled
  onEnableChildren?: () => void; // Action to enable children if the parent is interacted with
  appendDynamicBreadcrumbChild?: boolean; // Whether to append a dynamic breadcrumb child
  breadcrumbs: boolean; // Whether to show this route in breadcrumbs
  sectionSidebar?:
    | 'grandparent'
    | 'parent'
    | 'siblings'
    | 'children'
    | 'none'
    | null; // Determines how the sidebar should behave in relation to this route,
  sectionTabs?: 'parent' | 'siblings' | 'children' | 'none' | null; // Determines how the tabs should behave in relation to this route
}
