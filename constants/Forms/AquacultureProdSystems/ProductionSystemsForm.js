export const PROD_SYSTEMS_FORMS = {
  Ponds: {
    single_name: 'Pond',
    content: [
      {
        label:"What is the ownership of the pond?",
        name:"ownership_pond",
        required:true,
        type:"radio",
        value:[],
        options:[
          {
            value:"Individual",
            code:1
          },
          {
            value:"Group",
            code:2
          }
        ]
      },
      {
        label: 'What is the Status of the pond?',
        name: 'status_of_pond',
        type: 'radio',
        required:true,
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_pond',
                value: [],
                label: 'What is the surface area of your active system of pond',
                options: [
                  {
                    uuid: 'surface_area_of_active_units_pond_regular',
                    parallel_uuid: [
                      'surface_area_of_active_units_pond_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_length_pond',
                        value: '',
                        label: 'What is the Length in Meters of the active pond?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_width_pond',
                        value: '',
                        keyboardType: 'numeric',
                        label: 'What is the Width in Meters of the active pond?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_active_units_pond_circular',
                    parallel_uuid: [
                      'surface_area_of_active_units_pond_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    questions: [
                      {
                        type: 'text',
                        name: 'circular_surface_area_of_active_units_diameter_pond',
                        value: '',
                        label: 'What is the Diameter in Meters of the active pond?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_inactive_units_pond',
                value: [],
                label:
                  'What is the surface area of your inactive system of pond?',
                options: [
                  {
                    uuid: 'surface_area_of_inactive_units_pond_regular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_pond_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_length_pond',
                        value: '',
                        label: 'What is the Length in Meters of the inactive pond?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_width_pond',
                        value: '',
                        label: 'What is the Width in Meters of the inactive pond?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_inactive_units_pond_circular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_pond_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    questions: [
                      {
                        type: 'text',
                        name: 'circular_surface_area_of_inactive_units_diameter_pond',
                        value: '',
                        label: 'What is the Diameter in Meters  of the inactive pond?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  "Race ways": {
    single_name: 'Raceways',
    content: [
      {
        label: "What is the ownership of the raceways?",
        name: "ownership_raceways",
        required: true,
        type: "radio",
        value: [],
        options: [
          { value: "Individual", code: 1 },
          { value: "Group", code: 2 },
        ],
      },
      {
        label: 'What is the Status of Race way?',
        required:true,
        name: 'status_of_raceway',
        type: 'radio',
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_raceway',
                value: [],
                label: 'What is the surface area of your active system of raceway',
                options: [
                  {
                    uuid: 'surface_area_of_active_units_raceway_regular',
                    parallel_uuid: [
                      'surface_area_of_active_units_raceway_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_length_raceway',
                        value: '',
                        label: 'What is the Length in Meters of the active race way?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_width_raceway',
                        value: '',
                        keyboardType: 'numeric',
                        label: 'What is the Width in Meters of the active race way?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_active_units_raceway_circular',
                    parallel_uuid: [
                      'surface_area_of_active_units_raceway_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    questions: [
                      {
                        type: 'text',
                        name: 'circular_surface_area_of_active_units_diameter',
                        value: '',
                        label: 'What is the Diameter in Meters of the active race way?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_inactive_units_raceway',
                value: [],
                label:
                  'What is the surface area of your inactive system of raceway?',
                options: [
                  {
                    uuid: 'surface_area_of_inactive_units_raceway_regular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_raceway_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_length_raceway',
                        value: '',
                        label: 'What is the Length in Meters of the inactive race way?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_width_raceway',
                        value: '',
                        label: 'What is the Width in Meters of the inactive race way?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_inactive_units_raceway_circular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_raceway_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    questions: [
                      {
                        type: 'text',
                        name: 'circular_surface_area_of_inactive_units_diameter',
                        value: '',
                        label: 'What is the Diameter in Meters  of the inactive race way?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  Cages: {
    single_name: 'Cage',
    content: [
      {
        label: "What is the ownership of the cages?",
        name: "ownership_cages",
        required: true,
        type: "radio",
        value: [],
        options: [
          { value: "Individual", code: 1 },
          { value: "Group", code: 2 },
        ],
      },
      {
        required: true,
        option_code: 2,
        type: 'select',
        name: 'county_cage',
        value: [],
        label: 'If undertaking Cage culture, in which county?',
        options: [
          {county_id: 30, name: 'BARINGO', value: 'BARINGO'},
          {county_id: 36, name: 'BOMET', value: 'BOMET'},
          {county_id: 39, name: 'BUNGOMA', value: 'BUNGOMA'},
          {county_id: 40, name: 'BUSIA', value: 'BUSIA'},
          {
            county_id: 28,
            name: 'ELGEYO MARAKWET',
            value: 'ELGEYO MARAKWET',
          },
          {county_id: 14, name: 'EMBU', value: 'EMBU'},
          {county_id: 7, name: 'GARISSA', value: 'GARISSA'},
          {county_id: 43, name: 'HOMABAY', value: 'HOMABAY'},
          {county_id: 11, name: 'ISIOLO', value: 'ISIOLO'},
          {county_id: 34, name: 'KAJIADO', value: 'KAJIADO'},
          {county_id: 37, name: 'KAKAMEGA', value: 'KAKAMEGA'},
          {county_id: 35, name: 'KERICHO', value: 'KERICHO'},
          {county_id: 22, name: 'KIAMBU', value: 'KIAMBU'},
          {county_id: 3, name: 'KILIFI', value: 'KILIFI'},
          {county_id: 20, name: 'KIRINYAGA', value: 'KIRINYAGA'},
          {county_id: 45, name: 'KISII', value: 'KISII'},
          {county_id: 42, name: 'KISUMU', value: 'KISUMU'},
          {county_id: 15, name: 'KITUI', value: 'KITUI'},
          {county_id: 2, name: 'KWALE', value: 'KWALE'},
          {county_id: 31, name: 'LAIKIPIA', value: 'LAIKIPIA'},
          {county_id: 5, name: 'LAMU', value: 'LAMU'},
          {county_id: 16, name: 'MACHAKOS', value: 'MACHAKOS'},
          {county_id: 17, name: 'MAKUENI', value: 'MAKUENI'},
          {county_id: 9, name: 'MANDERA', value: 'MANDERA'},
          {county_id: 10, name: 'MARSABIT', value: 'MARSABIT'},
          {county_id: 12, name: 'MERU', value: 'MERU'},
          {county_id: 44, name: 'MIGORI', value: 'MIGORI'},
          {county_id: 1, name: 'MOMBASA', value: 'MOMBASA'},
          {county_id: 21, name: 'MURANGA', value: 'MURANGA'},
          {county_id: 47, name: 'NAIROBI', value: 'NAIROBI'},
          {county_id: 32, name: 'NAKURU', value: 'NAKURU'},
          {county_id: 29, name: 'NANDI', value: 'NANDI'},
          {county_id: 33, name: 'NAROK', value: 'NAROK'},
          {county_id: 46, name: 'NYAMIRA', value: 'NYAMIRA'},
          {county_id: 18, name: 'NYANDARUA', value: 'NYANDARUA'},
          {county_id: 19, name: 'NYERI', value: 'NYERI'},
          {county_id: 25, name: 'SAMBURU', value: 'SAMBURU'},
          {county_id: 41, name: 'SIAYA', value: 'SIAYA'},
          {county_id: 6, name: 'TAITA TAVETA', value: 'TAITA TAVETA'},
          {county_id: 4, name: 'TANA RIVER', value: 'TANA RIVER'},
          {county_id: 13, name: 'THARAKA-NITHI', value: 'THARAKA-NITHI'},
          {county_id: 26, name: 'TRANSZOIA', value: 'TRANSZOIA'},
          {county_id: 23, name: 'TURKANA', value: 'TURKANA'},
          {county_id: 27, name: 'UASIN GISHU', value: 'UASIN GISHU'},
          {county_id: 38, name: 'VIHIGA', value: 'VIHIGA'},
          {county_id: 8, name: 'WAJIR', value: 'WAJIR'},
          {county_id: 24, name: 'WEST POKOT', value: 'WEST POKOT'},
        ],
        related_questions: [],
      },
      {
        label: 'What is the Status of the cage?',
        name: 'status_of_cage',
        type: 'radio',
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_cage',
                value: [],
                label: 'What is the Volume M3 of your active system of cage',
                options: [
                    {
                      code: 1,
                      name: 'Regular Area',
                      value: 'Regular Area',
                      uuid:"Regular Area",
                      parallel_uuid:["Circular"],
                      questions: [
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_length_cage',
                          value: '',
                          label: 'What is the Length in Meters of the active cage?',
                          keyboardType:"numeric"
                        },
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_width_cage',
                          value: '',
                          label: 'What is the Width in Meters of the active cage?',
                          keyboardType:"numeric"
                        },
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_height_cage',
                          value: '',
                          label: 'What is the Height in Meters of the active cage?',
                          keyboardType:"numeric"
                        },
                      ],
                    },
                    {
                        code: 2,
                        name: 'Circular',
                        value: 'Circular',
                        parallel_uuid:["Regular Area"],
                        uuid:"Circular",
                        questions: [
                          {
                            required: true,
      
                            type: 'text',
                            name: 'diameter_height_cage',
                            value: '',
                            label:
                              ' What is the Diameter in Meters of the active Cage?',
                              keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'height_cage',
                            value:'',
                            label:
                              ' What is the Height in Meters of the active Cage?',
                              keyboardType:"numeric"
                          },

                        ],
                      },
                  ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
                {
                  option_code: 1,
                  type: 'radio',
                  name: 'surface_area_of_inactive_units_cage',
                  value: [],
                  label: 'What is the Volume M3 of your inactive system of cage',
                  options: [
                      {
                        code: 1,
                        name: 'Regular Area',
                        value: 'Regular Area',
                        uuid:"Regular Area",
                      parallel_uuid:["Circular"],
                        questions: [
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_length_cage',
                            value: '',
                            label: 'What is the Length in Meters of the inactive Cage?',
                            keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_width_cage',
                            value: '',
                            label: 'What is the Width in Meters of the inactive Cage?',
                            keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_height_cage',
                            value: '',
                            label: 'What is the Height in Meters of the inactive cage?',
                            keyboardType:"numeric"
                          },
                        ],
                      },
                      {
                          code: 2,
                          name: 'Circular',
                          value: 'Circular',
                          parallel_uuid:["Regular Area"],
                        uuid:"Circular",
                          questions: [
                            {
                              required: true,
            
                              type: 'text',
                              name: 'diameter_cage',
                              value: '',
                              label:
                                ' What is the Diameter in Meters of the inactive Cage?',
                                keyboardType:"numeric"
                            },
                            {
                              required: true,
                              type: 'text',
                              name: 'height_cage',
                              value:'',
                              label:
                                ' What is the Height in Meters of the inactive Cage?',
                                keyboardType:"numeric"
                            },
                          ],
                        },
                    ],
                },
              ],
          },
        ],
      },
    ],
  },

  Tanks: {
    single_name: 'Tank',
    content: [
      
      {
        label: "What is the ownership of the tanks?",
        name: "ownership_tanks",
        required: true,
        type: "radio",
        value: [],
        options: [
          { value: "Individual", code: 1 },
          { value: "Group", code: 2 },
        ],
      },
     
      {
        label: 'What is the Status of the tank?',
        name: 'status_of_tank',
        type: 'radio',
        required:true,
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_tank',
                value: [],
                label: 'What is the Volume M3 of your active system of tank',
                options: [
                    {
                      code: 1,
                      name: 'Regular Area',
                      value: 'Regular Area',
                      uuid:"Regular Area",
                      parallel_uuid:["Circular"],
                      questions: [
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_length_tank',
                          value: '',
                          label: 'What is the Length in Meters of the active tank?',
                          keyboardType:"numeric"
                        },
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_width_tank',
                          value: '',
                          label: 'What is the Width in Meters of the active tank?',
                          keyboardType:"numeric"
                        },
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_width_tank',
                          value: '',
                          label: 'What is the Height in Meters of the active tank?',
                          keyboardType:"numeric"
                        },
                      ],
                    },
                    {
                        code: 2,
                        name: 'Circular',
                        value: 'Circular',
                        parallel_uuid:["Regular Area"],
                        uuid:"Circular",
                        questions: [
                          {
                            required: true,
      
                            type: 'text',
                            name: 'diameter_height_tank',
                            value: '',
                            label:
                              ' What is the Diameter in Meters of the active Tanks?',
                              keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'height_tank',
                            value:'',
                            label:
                              ' What is the Height in Meters of the active Tanks?',
                              keyboardType:"numeric"
                          },
                        ],
                      },
                  ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
                {
                  option_code: 1,
                  type: 'radio',
                  name: 'surface_area_of_inactive_units_tank',
                  value: [],
                  label: 'What is the Volume M3 of your inactive system of tank',
                  options: [
                      {
                        code: 1,
                        name: 'Regular Area',
                        value: 'Regular Area',
                        parallel_uuid:"Regular Area",
                        uuid:["Circular"],
                        questions: [
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_length_tank',
                            value: '',
                            label: 'What is the Length in Meters of the inactive Tanks?',
                            keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_width_tank',
                            value: '',
                            label: 'What is the Width in Meters of the inactive Tanks?',
                            keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_width_tank',
                            value: '',
                            label: 'What is the Height in Meters of the inactive tank?',
                            keyboardType:"numeric"
                          },
                        ],
                      },
                      {
                          code: 2,
                          name: 'Circular',
                          value: 'Circular',
                          uuid:"Circular",
                          parallel_uuid:["Regular Area"],
                          questions: [
                            {
                              required: true,
            
                              type: 'text',
                              name: 'diameter_height_tank',
                              value: '',
                              label:
                                ' What is the Diameter in Meters of the inactive Tanks?',
                                keyboardType:"numeric"
                            },
                            {
                              required: true,
                              type: 'text',
                              name: 'height_tank',
                              value:'',
                              label:
                                ' What is the Height in Meters of the inactive Tanks?',
                                keyboardType:"numeric"
                            },
                          ],
                        },
                    ],
                },
              ],
          },
        ],
      },
    ],
  },

  Aquaponic: {
    single_name: 'Aquaponics',
    content: [
      {
        label: "What is the ownership of the aquaponics?",
        name: "ownership_aquaponics",
        required: true,
        type: "radio",
        value: [],
        options: [
          { value: "Individual", code: 1 },
          { value: "Group", code: 2 },
        ],
      },
      
      {
        label: 'What is the Status of the aquaponic?',
        name: 'status_of_aquaponic',
        required:true,
        type: 'radio',
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_aquaponic',
                value: [],
                label: 'What is the Volume M3 of your active system of aquaponic',
                options: [
                    {
                      code: 1,
                      name: 'Regular Area',
                      value: 'Regular Area',
                      uuid:"Regular Area",
                      parallel_uuid:["Circular"],
                      questions: [
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_length_aquaponic',
                          value: '',
                          label: 'What is the Length in Meters of the active aquaponic?',
                          keyboardType:"numeric"
                        },
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_width_aquaponic',
                          value: '',
                          label: 'What is the Width in Meters of the active aquaponic?',
                          keyboardType:"numeric"
                        },
                      ],
                    },
                    {
                        code: 2,
                        name: 'Circular',
                        value: 'Circular',
                        uuid:"Circular",
                        parallel_uuid:["Regular Area"],
                        questions: [
                          {
                            required: true,
      
                            type: 'text',
                            name: 'diameter_height_aquaponic',
                            value: '',
                            label:
                              ' What is the Diameter in Meters of the active Aquaponic?',
                              keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'height_aquaponic',
                            value:'',
                            label:
                              ' What is the Height in Meters of the active Aquaponic?',
                              keyboardType:"numeric"
                          },
                        ],
                      },
                  ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
                {
                  option_code: 1,
                  type: 'radio',
                  name: 'surface_area_of_inactive_units_aquaponic',
                  value: [],
                  label: 'What is the Volume M3 of your inactive system of aquaponic',
                  options: [
                      {
                        code: 1,
                        name: 'Regular Area',
                        value: 'Regular Area',
                        uuid:"Regular Area",
                        parallel_uuid:["Circular"],
                        questions: [
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_length_aquaponic',
                            value: '',
                            label: 'What is the Length in Meters of the inactive Aquaponic?',
                            keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_width_aquaponic',
                            value: '',
                            label: 'What is the Width in Meters of the inactive Aquaponic?',
                            keyboardType:"numeric"
                          },
                        ],
                      },
                      {
                          code: 2,
                          name: 'Circular',
                          value: 'Circular',
                          parallel_uuid:"Regular Area",
                          uuid:["Circular"],
                          questions: [
                            {
                              required: true,
            
                              type: 'text',
                              name: 'diameter_height_aquaponic',
                              value: '',
                              label:
                                ' What is the Diameter in Meters of the inactive Aquaponic?',
                                keyboardType:"numeric"
                            },
                            {
                              required: true,
                              type: 'text',
                              name: 'height_aquaponic',
                              value:'',
                              label:
                                ' What is the Height in Meters of the inactive Aquaponic?',
                                keyboardType:"numeric"
                            },
                          ],
                        },
                    ],
                },
              ],
          },
        ],
      },
    ],
  },

  RAS: {
    single_name: 'RAS',
    content: [
      {
        label: "What is the ownership of the ras?",
        name: "ownership_ras",
        required: true,
        type: "radio",
        value: [],
        options: [
          { value: "Individual", code: 1 },
          { value: "Group", code: 2 },
        ],
      },
      
      {
        label: 'What is the Status of the RAS?',
        name: 'status_of_RAS',
        type: 'radio',
        required:true,
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_RAS',
                value: [],
                label: 'What is the Volume M3 of your active system of RAS',
                options: [
                    {
                      code: 1,
                      name: 'Regular Area',
                      value: 'Regular Area',
                      uuid:"Regular Area",
                        parallel_uuid:["Circular"],
                      questions: [
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_length_RAS',
                          value: '',
                          label: 'What is the Length in Meters of the active RAS?',
                          keyboardType:"numeric"
                        },
                        {
                          required: true,
                          type: 'text',
                          name: 'regular_surface_area_of_active_units_width_RAS',
                          value: '',
                          label: 'What is the Width in Meters of the active RAS?',
                          keyboardType:"numeric"
                        },
                      ],
                    },
                    {
                        code: 2,
                        name: 'Circular',
                        value: 'Circular',
                        parallel_uuid:"Regular Area",
                          uuid:["Circular"],
                        questions: [
                          {
                            required: true,
      
                            type: 'text',
                            name: 'diameter_height_RAS',
                            value: '',
                            label:
                              ' What is the Diameter in Meters of the active RAS?',
                              keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'height_RAS',
                            value:'',
                            label:
                              ' What is the Height in Meters of the active RAS?',
                              keyboardType:"numeric"
                          },
                        ],
                      },
                  ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
                {
                  option_code: 1,
                  type: 'radio',
                  name: 'surface_area_of_inactive_units_RAS',
                  value: [],
                  label: 'What is the Volume M3 of your inactive system of RAS',
                  options: [
                      {
                        code: 1,
                        name: 'Regular Area',
                        value: 'Regular Area',
                        uuid:"Regular Area",
                        parallel_uuid:["Circular"],
                        questions: [
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_length_RAS',
                            value: '',
                            label: 'What is the Length in Meters of the inactive RAS?',
                            keyboardType:"numeric"
                          },
                          {
                            required: true,
                            type: 'text',
                            name: 'regular_surface_area_of_inactive_units_width_RAS',
                            value: '',
                            label: 'What is the Width in Meters of the inactive RAS?',
                            keyboardType:"numeric"
                          },
                        ],
                      },
                      {
                          code: 2,
                          name: 'Circular',
                          value: 'Circular',
                          parallel_uuid:"Regular Area",
                          uuid:["Circular"],
                          questions: [
                            {
                              required: true,
            
                              type: 'text',
                              name: 'diameter_height_RAS',
                              value: '',
                              label:
                                ' What is the Diameter in Meters of the inactive RAS?',
                                keyboardType:"numeric"
                            },
                            {
                              required: true,
                              type: 'text',
                              name: 'height_RAS',
                              value:'',
                              label:
                                ' What is the Height in Meters of the inactive RAS?',
                                keyboardType:"numeric"
                            },
                          ],
                        },
                    ],
                },
              ],
          },
        ],
      },
    ],
  },
  Dams: {
    single_name: 'Dam',
    content: [
      {
        label: "What is the ownership of the dams?",
        name: "ownership_dams",
        required: true,
        type: "radio",
        value: [],
        options: [
          { value: "Individual", code: 1 },
          { value: "Group", code: 2 },
        ],
      },
      {
        label: 'What is the Status of the Dam?',
        name: 'status_of_Dam',
        required:true,
        type: 'radio',
        options: [
          {
            value: 'Active',
            uuid: 'Active',
            parallel_uuid: ['Inactive'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_active_units_Dam',
                value: [],
                label: 'What is the surface area of your active system of Dam',
                options: [
                  {
                    uuid: 'surface_area_of_active_units_Dam_regular',
                    parallel_uuid: [
                      'surface_area_of_active_units_Dam_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_length_Dam',
                        value: '',
                        label: 'What is the Length in Meters of the active Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_active_units_width_Dam',
                        value: '',
                        keyboardType: 'numeric',
                        label: 'What is the Width in Meters of the active Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_active_units_Dam_circular',
                    parallel_uuid: [
                      'surface_area_of_active_units_Dam_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    // questions: [
                    //     {
                    //       type: 'polygon',
                    //       parcel_name: '',
                    //       required: true,
                    //       name: 'polygon_dam',
                    //       label: 'Record the polygon of the active Dam',
                    //       value: [],
                    //     },
                    //   ],
                  },
                ],
              },
            ],
          },
          {
            value: 'Inactive',
            uuid: 'Inactive',
            parallel_uuid: ['Active'],
            questions: [
              {
                option_code: 1,
                type: 'radio',
                name: 'surface_area_of_inactive_units_Dam',
                value: [],
                label:
                  'What is the surface area of your inactive system of Dam?',
                options: [
                  {
                    uuid: 'surface_area_of_inactive_units_Dam_regular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_Dam_circular',
                    ],
                    code: 1,
                    name: 'Regular Area',
                    value: 'Regular Area',
                    questions: [
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_length_Dam',
                        value: '',
                        label: 'What is the Length in Meters of the inactive Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                      {
                        option_code: 1,
                        type: 'text',
                        name: 'regular_surface_area_of_inactive_units_width_Dam',
                        value: '',
                        label: 'What is the Width in Meters of the inactive Dam?',
                        options: [],
                        keyboardType: 'numeric',
                      },
                    ],
                  },
                  {
                    uuid: 'surface_area_of_inactive_units_Dam_circular',
                    parallel_uuid: [
                      'surface_area_of_inactive_units_Dam_regular',
                    ],
                    code: 2,
                    name: 'Circular Area',
                    value: 'Circular Area',
                    // questions: [
                    //   {
                    //     type: 'polygon',
                    //     parcel_name: '',
                    //     required: true,
                    //     name: 'polygon_dam',
                    //     label: 'Record the polygon of the inactive Dam',
                    //     value: [],
                    //   },
                    // ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};
