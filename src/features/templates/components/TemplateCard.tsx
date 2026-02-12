import Image from 'next/image';
import { type CVTemplate } from '@/features/templates/types';
import { cn } from '@/shared/utils/cn';

interface TemplateCardProps {
  template: CVTemplate;
  selected?: boolean;
  onSelect: (id: string) => void;
}

export const TemplateCard = ({ template, selected = false, onSelect }: TemplateCardProps) => {
  return (
    <button
      onClick={() => onSelect(template.id)}
      className={cn(
        'group relative w-full rounded-xl border-2 transition-all duration-200',
        'hover:shadow-lg hover:scale-[1.02]',
        selected
          ? 'border-blue-500 shadow-md bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400'
          : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500 bg-white dark:bg-gray-800'
      )}
    >
      {/* Thumbnail */}
      <div className="aspect-3/4 w-full overflow-hidden rounded-t-lg bg-gray-50 dark:bg-gray-700">
        <img
          src={template.thumbnail}
          alt={`${template.name} template preview`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="p-4 text-left">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
          {template.isPremium && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400">
              Premium
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{template.description}</p>
        
        {/* Category badge */}
        <div className="mt-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">
            {template.category}
          </span>
        </div>
      </div>

      {/* Selected indicator */}
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 dark:bg-blue-400 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </button>
  );
};
