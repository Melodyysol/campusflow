export interface Faculty {
  id: string
  name: string
  departments: string[]
}

export const academicData: Record<string, Faculty[]> = {
  unilorin: [
    {
      id: 'engineering',
      name: 'Faculty of Engineering and Technology',
      departments: [
        'Computer Engineering',
        'Electrical Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Chemical Engineering',
        'Biomedical Engineering',
      ],
    },
    {
      id: 'physical-sciences',
      name: 'Faculty of Physical Sciences',
      departments: [
        'Computer Science',
        'Mathematics',
        'Statistics',
        'Physics',
        'Chemistry',
        'Industrial Chemistry',
      ],
    },
    {
      id: 'life-sciences',
      name: 'Faculty of Life Sciences',
      departments: [
        'Biochemistry',
        'Microbiology',
        'Plant Biology',
        'Zoology',
        'Biotechnology',
      ],
    },
    {
      id: 'arts',
      name: 'Faculty of Arts',
      departments: [
        'English',
        'History',
        'Linguistics',
        'Performing Arts',
        'Philosophy',
      ],
    },
    {
      id: 'education',
      name: 'Faculty of Education',
      departments: [
        'Educational Technology',
        'Counsellor Education',
        'Adult Education',
        'Primary Education',
      ],
    },
    {
      id: 'social-sciences',
      name: 'Faculty of Social Sciences',
      departments: [
        'Economics',
        'Political Science',
        'Sociology',
        'Geography',
        'Mass Communication',
      ],
    },
  ],
}

export const academicLevels = [
  '100 Level',
  '200 Level',
  '300 Level',
  '400 Level',
  '500 Level',
  '600 Level',
  'Postgraduate',
]
