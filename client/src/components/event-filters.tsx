import { Button } from "@/components/ui/button";

interface EventFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "All Events" },
  { id: "conference", label: "Conferences" },
  { id: "workshop", label: "Workshops" },
  { id: "networking", label: "Networking" },
  { id: "social", label: "Social" },
];

export default function EventFilters({ selectedCategory, onCategoryChange }: EventFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-8">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? "default" : "secondary"}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === category.id 
              ? "tab-active" 
              : "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground"
          }`}
          onClick={() => onCategoryChange(category.id)}
          data-testid={`filter-${category.id}`}
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
}
