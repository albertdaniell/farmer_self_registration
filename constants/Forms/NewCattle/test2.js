{
    label:
      "Does the household use any breeding services in turkey, duck and geese production?",
    required: true,
    type: "radio",
    value: [],
    name: "turkey_duck_geesebreeding_services",
    options: [
      {
        name: "Yes",
        value: "Yes",
        code: "01",
        uuid: "Yes_turkey_duck_geesebreeding_services",
        parallel_uuid: ["No_turkey_duck_geesebreeding_services"],
        questions: [
          {
            label:
              "What breeding methods does the household use in turkey, duck and geese production?",
            required: true,
            type: "multi_select",
            value: [],
            name: "turkey_duck_geesebreeding_methods",
            options:[
                {
                  value: "Natural",
                  code: "01",
                  uuid: "Natural",
                },
                {
                  value: "Artificial Insemination (AI)",
                  code: "02",
                  uuid: "Artificial Insemination (AI)",
                },
                {
                  value: "Sexing",
                  code: "03",
                  uuid: "Sexing",
                },
                {
                  value: "Artificial Incubation",
                  code: "04",
                  uuid: "Artificial Incubation",
                },
                {
                  value: "Hatchery Management",
                  code: "05",
                  uuid: "Hatchery Management",
                },
                {
                  value: "Other (Specify)",
                  code: "06",
                  uuid: "Other (Specify)",
                  questions: [
                    {
                      label:
                        "What Other breeding methods does the household use in turkey, duck and geese production?",
                      required: true,
                      type: "text",
                      value: "",
                      name: "turkey_duck_geeseother_breeding_methods",
                    },
                  ],
                },
              ]
          },
          [
            {
              value: "Government",
              code: "01",
              uuid: "Government",
              parallel_uuid: [
                "Private providers",
                "Community driven services",
                "Other farmers",
                "Other (Specify) breeding service",
              ],
            },
            {
              value: "Private providers",
              code: "02",
              uuid: "Private providers",
              parallel_uuid: [
                "Government",
                "Community driven services",
                "Other farmers",
                "Other (Specify) breeding service",
              ],
            },
            {
              value: "Community driven services",
              code: "03",
              uuid: "Community driven services",
              parallel_uuid: [
                "Government",
                "Private providers",
                "Other farmers",
                "Other (Specify) breeding service",
              ],
            },
            {
              value: "Other farmers",
              code: "04",
              uuid: "Other farmers",
              parallel_uuid: [
                "Government",
                "Private providers",
                "Community driven services",
                "Other (Specify) breeding service",
              ],
            },
            {
              value: "Other (Specify)",
              code: "05",
              uuid: "Other (Specify) breeding service",
              parallel_uuid: [
                "Government",
                "Private providers",
                "Community driven services",
                "Other farmers",
              ],
              questions: [
                {
                  label:
                    "What Other MAIN source of breeding service(s) used by the household in rabbit production?",
                  required: true,
                  type: "text",
                  value: "",
                  name: "rabbit_other_main_source_breeding_services",
                },
              ],
            },
          ]
        ],
      },
      {
        name: "No",
        value: "No",
        code: "02",
        uuid: "No_turkey_duck_geesebreeding_services",
        parallel_uuid: ["Yes_turkey_duck_geesebreeding_services"],
      },
    ],
}