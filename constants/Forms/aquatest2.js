
{
    option_code: 2,
    type: 'radio',
    name: 'surface_area_of_inactive_units_aquaponic',
    value: [],
    label:
      'What is the Volume M3 of your inactive system of aquaponic',
    options: [
      {
        uuid: "surface_area_of_inactive_units_aquaponic_cubical",
        parallel_uuid: ["surface_area_of_inactive_units_aquaponic_circular"],
        code: 1,
        name: 'Cubical',
        value: 'Cubical',
        questions: [
          {
            option_code: 1,
            type: 'text',
            name: 'regular_surface_area_of_inactive_units_length_aquaponic',
            value: 0,
            required:true,
            label: 'What is the Length of the inacitve unit for the aquaponic?',
            options: [],
            related_questions: [],
          },
          {
            option_code: 1,
            type: 'text',
            name: 'regular_surface_area_of_inactive_units_width_aquaponic',
            value:0,
            required:true,

            label: 'What is the Width of the inacitve unit for the aquaponic?',
            options: [],
            related_questions: [],
          },
          {
            option_code: 1,
            type: 'text',
            name: 'regular_surface_area_of_inactive_units_height_aquaponic',
            value: 0,
            required:true,
            label: 'What is the Height of the inacitve unit for the aquaponic?',
            options: [],
            related_questions: [],
          },
         
        ],
      },
      {
        uuid: "surface_area_of_inactive_units_aquaponic_circular",
        parallel_uuid: ["surface_area_of_inactive_units_aquaponic_cubical"],
        code: 2,
        name: 'Circular Area',
        value: 'Circular Area',
        questions: [
          {
            required:true,
            type: 'text',
            name: 'circular_surface_area_of_inactive_units_diameter_aquaponic',
            value: 0,
            label: 'What is the Diameter of the inacitve unit for the aquaponic?',
            options: [],
            related_questions: [],
          },
        ],
      },
    ],
    related_questions: [],
  },