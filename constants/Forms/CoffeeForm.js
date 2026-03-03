const CoffeeForm = [
    {
      is_editing: true,
      content: [
        {
            type: 'polygon',
            name: 'coffee_prod_system',
            label:
              'Take the Centroid of each coffee plot in a parcel and the  polygon coordinates',
            value: null,
            // required:true,
  
          },
       
       
        {
          type: 'select',
          name: 'coffee_prod_system',
          label:
            'What is the production system for coffee in the parcel?',
          value: null,
          required:true,

          options: [
            { "name": "Compact plantation", "value": "compact_plantation", "code": 1 },
            { "name": "Scattered trees", "value": "scattered_trees", "code": 2 },
            { "name": "Alley cropping", "value": "alley_cropping", "code": 3 },
            { "name": "Hedge cropping", "value": "hedge_cropping", "code": 4 }
          ]
        },
        {
          type: 'select',
          name: 'coffee_variety',
          label: 'Which variety of coffee do you have in your parcel?',
          value: null,
          required:true,
  
          options:[
            { "name": "Batian", "value": "batian", "code": "A" },
            { "name": "Ruiru 11", "value": "ruiru_11", "code": "B" },
            { "name": "SL-34", "value": "sl_34", "code": "C" },
            { "name": "SL-28", "value": "sl_28", "code": "D" },
            { "name": "K-7", "value": "k_7", "code": "E" },
            { "name": "Blue Mountain", "value": "blue_mountain", "code": "F" },
            { "name": "Robusta Coffee", "value": "robusta_coffee", "code": "G" },
            { "name": "Any other", "value": "any_other", "code": "H" }
          ]
        },
        {
          type: 'select',
          name: 'cofee_status',
          label:
            'What is the current status of your coffee farm?',
          value: null,
          required:true,
  
          options: [
            { "name": "Active and being harvested", "value": "active_harvested", "code": "A" },
            { "name": "Young and yet to be harvested", "value": "young_yet_to_be_harvested", "code": "B" },
            { "name": "Recently pruned and waiting to be harvested later", "value": "recently_pruned_waiting", "code": "C" },
            { "name": "Neglected for now but will be revived when things get better", "value": "neglected_will_revive", "code": "D" },
            { "name": "Neglected and there are no plans for revival", "value": "neglected_no_plans", "code": "E" }
          ]
        },
        {
          type: 'radio',
          name: 'main_water_source',
          label: 'If irrigated , what  is the main  source of water?',
          value: null,
          required:true,
  
          options:[
            {
              value: "previous_idle_land",
              code: 1,
              uuid: "previous_idle_land",
              parallel_uuid: [
                "acquired_forested_land",
                "acquired_non_forested_land",
                "Other source water coffee crop",
              ],
            },
            {
              value: "acquired_forested_land",
              code: 2,
              uuid: "acquired_forested_land",
              parallel_uuid: [
                "previous_idle_land",
                "acquired_non_forested_land",
                "Other source water coffee crop",
              ],
            },
            {
              value: "acquired_non_forested_land",
              code: 3,
              uuid: "acquired_non_forested_land",
              parallel_uuid: [
                "previous_idle_land",
                "acquired_forested_land",
                "Other source water coffee crop",
              ],
            },
            {
              value: "Other",
              code: null,
              uuid: "Other source water coffee crop",
              parallel_uuid: [
                "previous_idle_land",
                "acquired_forested_land",
                "acquired_non_forested_land",
              ],
              questions: [
                {
                  label:
                    "What is the other source of water for irrigation for the coffee?",
                  value: null,
                  type: "text",
                  name: "other_source_water_coffee",
                },
              ],
            },
          ]
        },
        {
            type: 'select',
            name: 'do_harvest_sell_coffee',
            label: 'Do you currently harvest and sell your coffee?',
            value: null,
            required:true,
    
            options: [
              { "name": "Yes", "value": "Yes", "code": 1 },
              { "name": "No", "value": "No", "code": 2 },
            ]
          },

          {
            type: 'select',
            name: 'when_coffee_harvesting',
            label: 'When was the current coffee you are harvesting planted?',
            value: null,
            required:true,
    
            options:[
                { "name": "Before 2020", "value": "before_2020", "code": 1 },
                { "name": "After 2020", "value": "after_2020", "code": 2,
                    questions:[
                        {
                            type:"select",
                            label:"If the current coffee you are harvesting was planted after 2020, what was the source of land?",
                            value:null,
                            required:true,
                            options:[
                                { "name": "Previous idle land", "value": "previous_idle_land", "code": 1 },
                                { "name": "Acquired forested land", "value": "acquired_forested_land", "code": 2 },
                                { "name": "Acquired non-forested land", "value": "acquired_non_forested_land", "code": 3 }
                              ]
                        }
                    ]
                 },
                { "name": "DK", "value": "dk", "code": 3 }
              ]
          },
        {
          type: 'multi_select',
          name: 'months_harvest_coffee',
          label:
            'Which  months do you usually harvest your coffee?',
          selected: [],
          options: [
            { "name": "January-March", "value": "january_march", "code": "A" },
            { "name": "April-June", "value": "april_june", "code": "B" },
            { "name": "March", "value": "march", "code": "C" },
            { "name": "July-September", "value": "july_september", "code": "D" },
            { "name": "October-December", "value": "october_december", "code": "E" }
          ]
        },
        {
            type: 'text',
            name: 'months_harvest_coffee',
            label:
              'What is the average yield of coffee (Cherry) per tree (in Kgs) during the time of harvesting?',
            value:null,
            required:true,
            keyboardType:"numeric"
          },
          {
            type: 'select',
            name: 'cofee_processing',
            label:
              'How do you usually process your coffee cherry?',
            value: null,
            options: [
                { "name": "Take to nearest factory", "value": "take_to_nearest_factory", "code": 1 },
                { "name": "Own pulping", "value": "own_pulping", "code": 2 },
                { "name": "Dry processing (Buni)", "value": "dry_processing_buni", "code": 3 }
              ]
          },
       
  
       
      ],
    },
  
 
  ];
  
  export {CoffeeForm};
  