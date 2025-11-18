import { Card } from "@/components/ui/card";
import { Check, ArrowRight, ImageOff, Heart } from "lucide-react";
import { College } from "@/types";

interface CollegeMatchCardProps {
  college: College;
  isSaved: boolean;
  onToggleSave: (collegeId: string) => void;
  isParentView: boolean;
  studentGPA?: number; // For determining early fit
}

const CollegeMatchCard = ({ college, isSaved, onToggleSave, isParentView, studentGPA = 3.7 }: CollegeMatchCardProps) => {
  // Determine early fit based on student GPA vs college selectivity
  const getEarlyFit = (): string => {
    // Parse acceptance rate to determine difficulty
    const acceptanceRate = parseFloat(college.acceptanceRate?.replace('%', '') || '50');
    
    // Simple logic: lower acceptance rate = more selective
    // Compare student GPA to determine fit
    if (acceptanceRate < 10) {
      // Highly selective schools
      return studentGPA >= 3.9 ? 'Early Match' : 'Early Reach';
    } else if (acceptanceRate < 20) {
      // Very selective schools
      return studentGPA >= 3.7 ? 'Early Match' : studentGPA >= 3.5 ? 'Early Reach' : 'Early Reach';
    } else if (acceptanceRate < 40) {
      // Selective schools
      return studentGPA >= 3.5 ? 'Early Match' : studentGPA >= 3.3 ? 'Early Safety' : 'Early Match';
    } else {
      // Less selective schools
      return studentGPA >= 3.3 ? 'Early Safety' : 'Early Match';
    }
  };

  const earlyFit = getEarlyFit();

  // Get vibes for display (max 2 instead of 3)
  const displayVibes = college.vibes?.slice(0, 2) || [
    "Strong academic community",
    "Collaborative environment"
  ];

  // Format stats line
  const statsLine = `Acceptance: ${college.acceptanceRate || 'N/A'} • ${college.size || '6,700 undergraduates'}`;

  // Image selection logic
  const getCollegeImage = (): { src: string; isMissing: boolean } => {
    // Priority 1: Use college.imageUrl if it exists
    if (college.imageUrl) {
      return { src: college.imageUrl, isMissing: false };
    }

    // Priority 2: Use local asset if slug exists
    if (college.slug) {
      return { src: `/assets/campuses/${college.slug}/iconic.jpg`, isMissing: false };
    }

    // Priority 3: Image is missing - return placeholder info
    return { src: '', isMissing: true };
  };

  const { src: imageSrc, isMissing: isImageMissing } = getCollegeImage();

  return (
    <Card 
      className="relative overflow-hidden rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-150 hover:scale-[1.03] cursor-pointer group min-w-[280px] flex-shrink-0"
      style={{ aspectRatio: '16/9' }}
    >
      {/* Full-bleed background image or placeholder */}
      <div className="absolute inset-0">
        {isImageMissing ? (
          // Missing image placeholder
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex flex-col items-center justify-center p-6 text-center">
            <ImageOff className="w-12 h-12 text-gray-400 mb-3" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-gray-600 mb-1">Campus image missing</p>
            <p className="text-xs text-gray-500 font-mono">
              Add {college.slug || 'college-slug'}/iconic.jpg
            </p>
          </div>
        ) : (
          <>
            <img
              src={imageSrc}
              alt={`${college.name} campus`}
              className="w-full h-full object-cover"
              onError={(e) => {
                // If image fails to load, show placeholder
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `
                    <div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex flex-col items-center justify-center p-6 text-center">
                      <svg class="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p class="text-sm font-semibold text-gray-600 mb-1">Campus image missing</p>
                      <p class="text-xs text-gray-500 font-mono">Add ${college.slug || 'college-slug'}/iconic.jpg</p>
                    </div>
                  `;
                }
              }}
            />
            
            {/* Smooth 5-stop gradient overlay covering bottom 75% */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 18.75%, rgba(0,0,0,0.45) 37.5%, rgba(0,0,0,0.20) 56.25%, rgba(0,0,0,0.00) 75%)'
              }}
            />
          </>
        )}
      </div>

      {/* Content overlay */}
      <div className="relative h-full flex flex-col justify-between p-4">
        {/* Top section: College Name and Early Fit Chip - Top Aligned */}
        <div className="flex items-start justify-between gap-2">
          {/* College Name - Left aligned */}
          <h3 className="text-white text-[18px] font-semibold leading-tight flex-1">
            {college.name}
          </h3>
          
          {/* Early Fit Chip - Right aligned with reduced right padding (50% less) */}
          <div 
            className="pl-3 pr-6 py-1.5 rounded-xl text-white text-xs font-bold shadow-md flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #C33CAB 0%, #B32E9F 25%, #A32893 50%, #932287 75%, #8B1874 100%)'
            }}
          >
            {earlyFit}
          </div>
        </div>

        {/* Bottom section: College info */}
        <div className="space-y-1.5">
          {/* Vibe Characteristics - Only 2 checkmarks */}
          <div className="space-y-1.5">
            {displayVibes.map((vibe, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-white flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-white text-[13px] font-medium leading-snug">
                  {vibe}
                </span>
              </div>
            ))}
          </div>

          {/* Stats Line */}
          <div className="flex items-center justify-between pt-2">
            <p className="text-white/90 text-[12px] font-normal">
              {statsLine}
            </p>
            
            {/* View More Button */}
            <button 
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-white text-xs font-medium backdrop-blur-sm hover:bg-white/10 transition-colors"
              style={{ backgroundColor: 'rgba(0,0,0,0.40)' }}
            >
              View more
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Heart Icon - Top Right Corner - Outline when unsaved, filled when saved */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(college.id);
        }}
        className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform"
        style={{
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))'
        }}
        aria-label={isSaved ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart
          className={`w-5 h-5 transition-colors ${
            isSaved 
              ? 'fill-[#E91E8C] text-[#E91E8C]' 
              : 'fill-none text-white'
          }`}
          strokeWidth={2}
        />
      </button>
    </Card>
  );
};

export default CollegeMatchCard;