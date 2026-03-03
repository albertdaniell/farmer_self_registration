import uuid from 'react-native-uuid';

const generateMonthQuestion = serviceName => [
  {
    q_code:"L01",
    type: 'multi_select',
    required: true,
    name: 'month',
    label: `Which month(s) of the year do you require for ${serviceName}?`,
    options: [
      {name: 'January', value: 'January'},
      {name: 'February', value: 'February'},
      {name: 'March', value: 'March'},
      {name: 'April', value: 'April'},
      {name: 'May', value: 'May'},
      {name: 'June', value: 'June'},
      {name: 'July', value: 'July'},
      {name: 'August', value: 'August'},
      {name: 'September', value: 'September'},
      {name: 'October', value: 'October'},
      {name: 'November', value: 'November'},
      {name: 'December', value: 'December'},
    ],
    value: [],
  },
];

const SECTION_L_FORMS = {
  name: 'Section L',
  heading: 'SECTION L: SERVICES',
  content: [
    {
      q_code:"L02",
      value: [],
      type: 'multi_select',
      name: 'services',
      label: 'Which of the following services do you require on your farm?',
      required: true,
      options: [
        'Crop spraying',
        'Transportation services',
        'Tractor services',
        'Insurance services',
        'Farm planning and survey services',
        'Consultant /advisory services',
        'Repairs and maintenance on farm property',
        'Security services (if applicable) to safeguard the farm and',
        'Clearing of land',
        'Ploughing',
        'Harrowing',
        'Nursery establishment',
        'Seeding/planting',
        'Transplanting',
        'Gapping',
        'Thinning',
        'Field guarding',
        'Weeding',
        'Pruning',
        'Fertilizer application',
        'Herbicide application',
        'Harvesting',
        'Threshing',
        'Drying',
        'Sorting/grading',
        'Packing/bagging',
        'Burning',
        'Loading/ Offloading',
        'Bird scaring',
        'Soil testing',
        'Bailing',
        'Feed formulation',
        'Silage making',
        'Breeding & Vaccination'
      ].map(name => ({
        name,
        value: name,
        uuid: uuid.v4(),
        questions: generateMonthQuestion(name), // Dynamically generate label for each service
      })),
    },
  ],
};

export {SECTION_L_FORMS, generateMonthQuestion};
