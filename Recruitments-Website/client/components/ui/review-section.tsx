import React from 'react';
import { ReviewSection as ReviewSectionType, getReviewFieldProps, ReviewField } from '@/lib/form-review-utils';

interface ReviewSectionProps {
  sections: ReviewSectionType[];
}

function renderReviewFieldValue(field: ReviewField) {
  const props = getReviewFieldProps(field);
  
  switch (props.type) {
    case 'link':
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline hover:text-primary/80"
        >
          {props.text}
        </a>
      );
    case 'multiselect':
      return (
        <div className="flex flex-wrap gap-2">
          {props.items.map((item, index) => (
            <span
              key={index}
              className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium"
            >
              {item}
            </span>
          ))}
        </div>
      );
    default:
      return <p className="font-medium">{props.text}</p>;
  }
}

export function ReviewSection({ sections }: ReviewSectionProps) {
  if (sections.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No information to review yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold mb-4">Review Your Application</h3>
        <p className="text-muted-foreground">
          Please review all the information you&apos;ve provided before submitting your application.
        </p>
      </div>

      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="bg-muted/50 rounded-lg p-6 space-y-4">
          <h4 className="font-semibold text-lg">{section.title}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {section.fields.map((field, fieldIndex) => (
              <div key={fieldIndex} className={field.type === 'multiselect' ? 'md:col-span-2' : ''}>
                <span className="text-muted-foreground">{field.label}:</span>
                <div className="mt-1">
                  {renderReviewFieldValue(field)}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}