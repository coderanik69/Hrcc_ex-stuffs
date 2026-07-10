import { FormConfig, Question } from './form-configs';

export interface ReviewSection {
  title: string;
  fields: ReviewField[];
}

export interface ReviewField {
  label: string;
  value: string;
  type: 'text' | 'multiselect' | 'link';
  fieldId: string;
}

/**
 * Generates review sections based on form configuration and user data
 */
export function generateReviewSections(
  formConfig: FormConfig,
  formData: Record<string, string | number>,
  selectedFields?: string[]
): ReviewSection[] {
  const sections: ReviewSection[] = [];
  const yearOfStudy = Number(formData.yearOfStudy);

  // Process each step in the form config
  formConfig.steps.forEach((step) => {
    // Skip the review step itself
    if (step.id === 'application-review') return;

    // Filter questions based on conditions
    const filteredQuestions = getFilteredQuestions(
      step.questions,
      yearOfStudy,
      selectedFields
    );

    // Only create section if there are questions with data
    const fieldsWithData = filteredQuestions
      .map((question) => createReviewField(question, formData))
      .filter((field) => field !== null) as ReviewField[];

    if (fieldsWithData.length > 0) {
      sections.push({
        title: step.title,
        fields: fieldsWithData,
      });
    }
  });

  return sections;
}

/**
 * Filters questions based on year of study and selected fields
 */
function getFilteredQuestions(
  questions: Question[],
  yearOfStudy: number,
  selectedFields?: string[]
): Question[] {
  return questions.filter((question) => {
    // Check year filter
    if (question.showForYears && !question.showForYears.includes(yearOfStudy)) {
      return false;
    }

    // Check field filter
    if (question.showForFields && selectedFields) {
      return question.showForFields.some((field) =>
        selectedFields.includes(field)
      );
    }

    return true;
  });
}

/**
 * Creates a review field from a question and form data
 */
function createReviewField(
  question: Question,
  formData: Record<string, string | number>
): ReviewField | null {
  const value = formData[question.id];
  
  // Skip if no data provided
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return null;
  }

  let processedValue = String(value);
  let fieldType: 'text' | 'multiselect' | 'link' = 'text';

  // Handle different question types
  if (question.type === 'checkbox') {
    fieldType = 'multiselect';
    // Convert comma-separated values to readable format using options
    if (question.options) {
      const selectedValues = processedValue.split(',');
      const labels = selectedValues
        .map((val) => {
          const option = question.options?.find((opt) => String(opt.value) === val);
          return option ? option.label : val;
        })
        .filter(Boolean);
      processedValue = labels.join(', ');
    }
  } else if (question.type === 'select' && question.options) {
    // Convert select value to label
    const option = question.options.find((opt) => String(opt.value) === String(value));
    processedValue = option ? option.label : processedValue;
  } else if (question.id.toLowerCase().includes('linkedin') || 
             question.id.toLowerCase().includes('link') ||
             processedValue.startsWith('http')) {
    fieldType = 'link';
  }

  return {
    label: question.label,
    value: processedValue,
    type: fieldType,
    fieldId: question.id,
  };
}

/**
 * Gets field mappings for special cases (like interested fields)
 */
export function getFieldMappings(): Record<string, Record<string, string>> {
  return {
    interestedFields: {
      'web-design': 'Web Designing',
      'graphic-design': 'Graphic Designing',
      'photography-videography': 'Photography, Videography & Editing',
      'frontend': 'Frontend Development',
      'backend': 'Backend Development',
      'fullstack': 'Full Stack Development',
      'mobile': 'Mobile Development',
      'devops': 'DevOps',
      'ai-ml': 'AI/ML',
      'cybersecurity': 'Cybersecurity',
      'blockchain': 'Blockchain',
      'game-dev': 'Game Development',
      'data-science': 'Data Science',
    },
  };
}

/**
 * Gets the appropriate component props for rendering a review field value
 */
export function getReviewFieldProps(field: ReviewField) {
  switch (field.type) {
    case 'link':
      return {
        type: 'link' as const,
        href: field.value,
        text: 'View Link'
      };
    case 'multiselect':
      return {
        type: 'multiselect' as const,
        items: field.value.split(', ')
      };
    default:
      return {
        type: 'text' as const,
        text: field.value
      };
  }
}