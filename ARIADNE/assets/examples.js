const examples = [
  {
    "image": "assets/b_stitch_scene0046_00.png",
    "question": "find the backpack that is farthest away from the window",
    "dataset": "Nr3D",
    "scene": "scene0046_00",
    "tool": "Stitch",
    "focus": "The backpack is the farthest one from the window.",
    "note": "Target backpack 50 is farther from window 56 than backpack 52.",
    "crop": [
      0,
      0,
      1024,
      943
    ],
    "rows": [
      [
        50,
        "yes",
        "yes"
      ],
      [
        52,
        "uncertain",
        "no"
      ]
    ]
  },
  {
    "image": "assets/a_stitch_scene0251_00.png",
    "question": "the open door by the trash cans leading into a room with white flooring",
    "dataset": "Nr3D",
    "scene": "scene0251_00",
    "tool": "Stitch",
    "focus": "The door leads into a room that has white flooring.",
    "note": "Target door 14 and the light floor beyond are visible beside the trash cans.",
    "crop": [
      0,
      0,
      1024,
      485
    ],
    "rows": [
      [
        13,
        "uncertain",
        "uncertain"
      ],
      [
        14,
        "yes",
        "yes"
      ]
    ]
  },
  {
    "image": "assets/c_render_scene0251_00.png",
    "question": "the door between grey trash can and two folding tables",
    "dataset": "Nr3D",
    "scene": "scene0251_00",
    "tool": "Render",
    "focus": "The door is between a grey trash can and two folding tables.",
    "note": "Target door 13 is visible between the trash cans and the folding tables.",
    "crop": [
      0,
      176,
      960,
      720
    ],
    "rows": [
      [
        13,
        "yes",
        "yes"
      ],
      [
        14,
        "uncertain",
        "no"
      ]
    ]
  },
  {
    "image": "assets/d_render_scene0644_00.png",
    "question": "this is a rectangular flat panel monitor . it is the last monitor on the right in the front row of monitors .",
    "dataset": "ScanRefer",
    "scene": "scene0644_00",
    "tool": "Render",
    "focus": "The monitor is the last one on the right among the monitors in the front row.",
    "note": "Target monitor 42 is rightmost in the front row; rear monitors remain visible.",
    "crop": [
      0,
      153,
      960,
      720
    ],
    "rows": [
      [
        2,
        "yes",
        "uncertain"
      ],
      [
        10,
        "uncertain",
        "no"
      ],
      [
        42,
        "yes",
        "yes"
      ],
      [
        57,
        "uncertain",
        "uncertain"
      ]
    ]
  }
];
