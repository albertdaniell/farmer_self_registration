{
    option_code: 1,
    type: 'radio',
    name: 'surface_area_of_active_units_dam',
    value: [],
    label:
      'What is the surface area of your active system of dam',
    options: [
      {
        uuid: "surface_area_of_active_units_dam_regular",
        parallel_uuid: ["surface_area_of_active_units_dam_circular"],
        code: 1,
        name: 'Regular Area',
        value: 'Regular Area',
        questions: [
          {
            option_code: 1,
            type: 'text',
            name: 'regular_surface_area_of_active_units_length_dam',
            value: {
              Length: 0,
              Width: 0,
            },
            label: 'What is the Length of the active unit for the dam?',
            options: [],
            related_questions: [],
          },
          {
            option_code: 1,
            type: 'text',
            name: 'regular_surface_area_of_active_units_width_dam',
            value: {
              Length: 0,
              Width: 0,
            },
            label: 'What is the Width of the active unit for the dam?',
            options: [],
            related_questions: [],
          },
          
        ],
      },
      {
        uuid: "surface_area_of_active_units_dam_circular",
        parallel_uuid: ["surface_area_of_active_units_dam_regular"],
        code: 2,
        name: 'Circular Area',
        value: 'Circular Area',
        questions: [
          {
            type: 'text',
            name: 'circular_surface_area_of_active_units_diameter',
            value: '',
            label: 'What is the Diameter of the active unit for the dam?',
            options: [],
            related_questions: [],
          },
        ],
      },
    ],
    related_questions: [],
  },