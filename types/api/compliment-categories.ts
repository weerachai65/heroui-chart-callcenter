export interface FeedbackCategory {
  name: string;
  count: number;
}

export interface ComplimentCategoryData {
  month: string;
  feedback_categories: FeedbackCategory[];
}

export interface ComplimentCategoriesResponse {
  data: ComplimentCategoryData[];
}
