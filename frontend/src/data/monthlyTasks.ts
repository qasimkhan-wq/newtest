export interface MonthTask {
  title: string;
  description: string;
  time: string;
}

export interface MonthlyTasks {
  month: string;
  tasks: MonthTask[];
}

export const monthlyTasks: MonthlyTasks[] = [
  {
    month: "January",
    tasks: [
      {
        title: "Register for spring SAT/ACT",
        description: "Sign up for March or April test dates while spots are available",
        time: "10 min"
      },
      {
        title: "Research summer programs",
        description: "Explore academic programs, internships, or volunteer opportunities",
        time: "30 min"
      }
    ]
  },
  {
    month: "February",
    tasks: [
      {
        title: "Attend college fairs",
        description: "Meet with college reps and collect information on schools of interest",
        time: "2 hrs"
      },
      {
        title: "Start building your college list",
        description: "Identify 10-15 schools across reach, target, and safety categories",
        time: "45 min"
      }
    ]
  },
  {
    month: "March",
    tasks: [
      {
        title: "Take SAT/ACT",
        description: "Complete your spring standardized test and review your performance",
        time: "4 hrs"
      },
      {
        title: "Schedule spring campus visits",
        description: "Plan visits during spring break to schools on your list",
        time: "1 hr"
      }
    ]
  },
  {
    month: "April",
    tasks: [
      {
        title: "Visit college campuses",
        description: "Tour schools, attend info sessions, and talk to current students",
        time: "varies"
      },
      {
        title: "Meet with your counselor",
        description: "Discuss your college list and get guidance on senior year courses",
        time: "30 min"
      }
    ]
  },
  {
    month: "May",
    tasks: [
      {
        title: "Finalize summer plans",
        description: "Confirm your summer program, job, or volunteer commitment",
        time: "15 min"
      },
      {
        title: "Request teacher recommendations",
        description: "Ask 2 teachers who know you well to write letters for fall applications",
        time: "20 min"
      }
    ]
  },
  {
    month: "June",
    tasks: [
      {
        title: "Start brainstorming essays",
        description: "Review Common App prompts and begin thinking about your story",
        time: "1 hr"
      },
      {
        title: "Create application accounts",
        description: "Set up Common App, Coalition App, and individual school portals",
        time: "30 min"
      }
    ]
  },
  {
    month: "July",
    tasks: [
      {
        title: "Draft your personal statement",
        description: "Write your first draft of your main college essay",
        time: "3 hrs"
      },
      {
        title: "Update your activities list",
        description: "Document all your extracurriculars, awards, and leadership roles",
        time: "1 hr"
      }
    ]
  },
  {
    month: "August",
    tasks: [
      {
        title: "Finalize your college list",
        description: "Narrow down to 8-12 schools you'll actually apply to",
        time: "1 hr"
      },
      {
        title: "Complete Common App profile",
        description: "Fill in all demographic, academic, and family information",
        time: "2 hrs"
      }
    ]
  },
  {
    month: "September",
    tasks: [
      {
        title: "Complete your soul scan",
        description: "Discover your strengths and best-fit college environments",
        time: "8 min"
      },
      {
        title: "Finalize your junior year course schedule",
        description: "Lock in your spring semester classes with your counselor",
        time: "15 min"
      }
    ]
  },
  {
    month: "October",
    tasks: [
      {
        title: "Submit Early Decision/Action apps",
        description: "Complete and submit all early applications by November 1st deadline",
        time: "varies"
      },
      {
        title: "Request official transcripts",
        description: "Ask your counselor to send transcripts to all schools on your list",
        time: "10 min"
      }
    ]
  },
  {
    month: "November",
    tasks: [
      {
        title: "Work on supplemental essays",
        description: "Write school-specific essays for Regular Decision applications",
        time: "4 hrs"
      },
      {
        title: "Complete FAFSA and CSS Profile",
        description: "Submit financial aid applications as early as possible",
        time: "2 hrs"
      }
    ]
  },
  {
    month: "December",
    tasks: [
      {
        title: "Submit Regular Decision apps",
        description: "Complete all remaining applications by January 1st deadlines",
        time: "varies"
      },
      {
        title: "Check Early Decision results",
        description: "Review your ED/EA decisions and adjust your RD list if needed",
        time: "30 min"
      }
    ]
  }
];