import type { ReactElement, CSSProperties } from 'react';

export const LOADER_URL: string;

export interface GradesReviewsProps {
  /** A saved widget id from my.grades.com > Review Widgets, or a publishable key starting with gk_. */
  widget?: string;
  /** A publishable website key, for a widget described by its type and settings. */
  publishableKey?: string;
  /** The layout, such as "carousel", "grid", "list", "badge" or "pill". */
  type?: string;
  /** More widget settings, written as data attributes. Other props work too. */
  options?: Record<string, string | number | boolean>;
  className?: string;
  style?: CSSProperties;
  id?: string;
  [setting: string]: unknown;
}

export function GradesReviews(props: GradesReviewsProps): ReactElement;

export function widgetAttributes(options?: GradesReviewsProps): {
  tag: 'div' | 'span';
  attributes: [string, string][];
};

export function renderWidget(options?: GradesReviewsProps): string;
