export interface FacultyCoordinator {
  name: string;
  image: string;
  designation: string;
  dept: string;
}

export interface StudentCoordinator {
  name: string;
  image: string;
  roll_no: string;
}

export interface SubCoordinator {
  name: string;
  roll_no: string;
}

export interface Event {
  id: number;
  event_title: string;
  cover_image: string;
  sub_heading: string;
  description: string;
  registration_link: string;
  guidelines: string[];
  event_faculty_coordinator: FacultyCoordinator[];
  event_student_coordinators: StudentCoordinator[];
  event_sub_coordinators: SubCoordinator[];
}

export const events: Event[] = [
  {
    id: 1,
    event_title: 'CLUE FUSION',
    cover_image:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
    sub_heading: 'Four Clues. One Connection.',
    description:
      'Clue Fusion is a fun and brain-teasing game where participants are given four related words or clues and must identify the single concept that connects all of them. The challenge is to think logically, recognize patterns, and find the common theme.\n\nExample: Neural Network • Recurrent Network • Layers • Connections → Deep Learning',
    registration_link:
      'https://docs.google.com/forms/d/e/1FAIpQLSc4JemTAMoYozToZkDZXucxBWl68g68WQ8EH9AvpfhmzUdnhw/viewform?usp=header',

    guidelines: [
      'Participants must identify the common concept connecting four given clues.',
      'Each question consists of four related words or hints.',
      'Think logically and identify the hidden connection.',
      'Participants must answer within the given time limit.',
      'Each correct answer earns points.',
      'The participant with the highest score will be declared the winner.',
    ],

    event_faculty_coordinator: [
      {
        name: 'Mr. T. Jagadeesh',
        image: '/jagadeeshsir.jpeg',
        designation: 'Assistant Professor',
        dept: 'Department of CSE (AI)',
      },
    ],

    event_student_coordinators: [
      {
        name: 'Amara Sri loukya',
        image: '/cluefusionc1.jpeg',
        roll_no: '24A31A4367',
      },
      {
        name: 'Sesetti Hima Priyanka',
        image: '/cluefusionc2.jpeg',
        roll_no: '24A31A4394',
      },
    ],

    event_sub_coordinators: [
      {
        name: 'Asritha Mani Narlajarla',
        roll_no: '24A31A43F3',
      },
      {
        name: 'M.Venakata Pardhu',
        roll_no: '24A31A43H6',
      },
      {
        name: 'Padamavathi sana',
        roll_no: '24A31A4326',
      },
      {
        name: 'R. V. Manikanta',
        roll_no: '24A31A43J3',
      },
      {
        name: 'K.Niharika',
        roll_no: '24A31A43E6',
      },
    ],
  },

  {
    id: 2,
    event_title: 'BUG2GOLD',
    cover_image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    sub_heading: 'Debug Your Way to Glory',
    description:
      'BUG2GOLD is a coding challenge event where participants test their programming skills, logical thinking, debugging ability, and problem-solving speed through three exciting rounds. From finding errors to solving hidden problems and recreating code from outputs, participants must prove their coding skills to reach the gold!',
    registration_link:
      'https://docs.google.com/forms/d/e/1FAIpQLSc4JemTAMoYozToZkDZXucxBWl68g68WQ8EH9AvpfhmzUdnhw/viewform?usp=header',

    guidelines: [
      'Participants must compete in three challenging rounds.',
      'Round 1 – ERRATIX: Identify and correct errors in the given buggy code.',
      'Round 2 – Code Clash: Uncover hidden programming problems and solve them.',
      'Round 3 – Reverse Coding: Recreate the code using the given output.',
      'Participants must follow the specified programming language requirements.',
      'Correctness, logic, accuracy, and completion time will be considered.',
      'Participants must complete each round within the given time limit.',
    ],

    event_faculty_coordinator: [
      {
        name: 'Mrs. K. Dharma Ratnam',
        image: '/dharmamam.jpeg',
        designation: 'Assistant Professor',
        dept: 'Department of CSE (AI)',
      },
    ],

    event_student_coordinators: [
      {
        name: 'A.Manju Sri',
        image: '/bug2goldc1.jpeg',
        roll_no: '24A31A43D3',
      },
      {
        name: 'P.Sri kavya',
        image: '/bug2goldc2.jpeg',
        roll_no: '25A25A4315',
      },
    ],

    event_sub_coordinators: [
      {
        name: 'T. S. S. Lahari',
        roll_no: '24A31A4327',
      },
      {
        name: 'K.L.V.G.Harini',
        roll_no: '24A31A4316',
      },
      {
        name: 'Padala Navyasri',
        roll_no: '24A31A43F4',
      },
      {
        name: 'Kunapureddi Pavani',
        roll_no: '25A35A4314',
      },
      {
        name: 'Bhuvana Sree Megham',
        roll_no: '24A31A43F0',
      },
      {
        name: 'Ishana shikalgar',
        roll_no: '24A31A43E2',
      },
    ],
  },

  {
    id: 3,
    event_title: 'PROMPT TO PROFIT',
    cover_image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    sub_heading: 'Turn Waste into Worth with AI!',
    description:
      'Prompt to Profit is an online event where participants receive a waste item and use AI tools to transform it into a useful, innovative, or valuable product. They showcase their idea and explain how AI helped them reinvent the waste.\n\nExample: A plastic bottle → AI-generated idea of a self-watering plant pot.',
    registration_link:
      'https://docs.google.com/forms/d/e/1FAIpQLSeA9ak3kpvH7sQpOl5OTqWp52wPbWY8_hVnTeDcC8IIyyEY9A/viewform?usp=publish-editor',

    guidelines: [
      'The event will be conducted in online mode.',
      'Participants will receive a waste item or waste material as a challenge.',
      'Use AI tools to generate an innovative product idea.',
      'The proposed solution must demonstrate creativity and practical usefulness.',
      'Participants must showcase their idea with AI-generated visuals or a presentation.',
      'Explain how AI contributed to transforming the waste material.',
      'Originality, innovation, sustainability, and presentation will be evaluated.',
    ],

    event_faculty_coordinator: [
      {
        name: 'Mr. D. Ramesh',
        image: '/Rameshsir.png',
        designation: 'Assistant Professor',
        dept: 'Department of CSE (AI)',
      },
    ],

    event_student_coordinators: [
      {
        name: 'Penkey Reena Harshitha',
        image: '/prompttoprofitc1.jpeg',
        roll_no: '24A31A4387',
      },
      {
        name: 'Jyoshni Juthuka',
        image: '/prompttoprofitc2.jpeg',
        roll_no: '24A31A4313',
      },
    ],

    event_sub_coordinators: [
      {
        name: 'M chandrakumar',
        roll_no: '24A31A43B3',
      },
      {
        name: 'Dasari Geethika',
        roll_no: '24A31A4306',
      },
      {
        name: 'K Rajyalakshmi',
        roll_no: '24A31A4380',
      },
      {
        name: 'M Abhirami',
        roll_no: '24A31A4319',
      },
      {
        name: 'Jetti Mehar Ramya Srinidhi',
        roll_no: '24A31A4376',
      },
    ],
  },

  {
    id: 4,
    event_title: 'APEX AI: THE MACHINE MIND GALLERY',
    cover_image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    sub_heading: 'Where Intelligence Meets Innovation.',
    description:
      'APEX AI: The Machine Mind Gallery is a project expo showcasing innovative AI-based projects. Participants present their intelligent solutions, demonstrate their models, and explore how AI can solve real-world problems through creativity and technology.',
    registration_link:
      'https://docs.google.com/forms/d/e/1FAIpQLSeSke6xu8Z_QTafFNFwY4H-s2UCxOs9YTwq27zPBFgWnW2iEw/viewform?usp=header',

    guidelines: [
      'Participants must present an AI-based project or working prototype.',
      'Projects should demonstrate innovation and real-world applicability.',
      'Participants must explain the problem statement and proposed solution.',
      'A live demonstration of the project should be provided wherever possible.',
      'Participants must explain the technologies, tools, and AI models used.',
      'Projects will be evaluated based on innovation, technical implementation, practical impact, and presentation.',
      'Participants must be prepared to answer questions from evaluators.',
    ],

    event_faculty_coordinator: [
      {
        name: 'Mr. B. Srinivas Rao',
        image: '/srinivassir.png',
        designation: 'Assistant Professor',
        dept: 'Department of CSE (AI)',
      },
    ],

    event_student_coordinators: [
      {
        name: 'Rayudu Kala Naga Deepika',
        image: '/apexaic1.jpeg',
        roll_no: '24A31A4325',
      },
      {
        name: 'Md.Masthan Ahmed',
        image: '/apexaic2.png',
        roll_no: '24A31A43H7',
      },
    ],

    event_sub_coordinators: [
      {
        name: 'Kotha . S. V. M. Sri Mourya',
        roll_no: '24A31A43H3',
      },
      {
        name: 'Nageswari Vasireddy',
        roll_no: '24A31A4330',
      },
      {
        name: 'Dasari Eesha sri',
        roll_no: '24A31A4373',
      },
      {
        name: 'Dudala Younis',
        roll_no: '24A31A4307',
      },
      {
        name: 'G Prathyusha',
        roll_no: '24A31A4374',
      },
    ],
  },
];
