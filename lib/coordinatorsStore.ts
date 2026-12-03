export interface HodCoordinator {
  name: string;
  designation: string;
  image: string;
}

export interface FacultyCoordinatorInfo {
  name: string;
  designation: string;
  image: string;
}

export interface StudentCoordinatorInfo {
  name: string;
  roll_no: string;
  mobile: string;
  image: string;
}

export interface TechMediaCoordinatorInfo {
  name: string;
  roll_no: string;
}

export const hodCoordinator: HodCoordinator = {
  name: 'Mrs. K. Lakshmi Viveka',
  designation: 'Associate Professor & Head of the Department, CSE (AI)',
  image: '/hod.jpeg',
};

export const facultyCoordinators: FacultyCoordinatorInfo[] = [
  {
    name: 'Mr. P. Krishna Chaitanya',
    designation: 'Assistant Professor · Dept. of CSE (AI)',
    image: '/kc.png',
  },
  {
    name: 'Mrs. T. Tejasvi',
    designation: 'Assistant Professor · Dept. of CSE (AI)',
    image: '/tejumam.png',
  },
];

export const studentCoordinators: StudentCoordinatorInfo[] = [
  {
    name: 'Chikkam Santhoshi Varshini',
    roll_no: '24A31A43D8',
    mobile: '7288848831',
    image: '/varshini.png',
  },
  {
    name: 'O. Rama Krishna',
    roll_no: '24A31A4356',
    mobile: '6281757647',
    image: '/rk.jpeg',
  },
];

export const techCoordinators: TechMediaCoordinatorInfo[] = [
  {
    name: 'Joga Poorna Venkata Sai Ganesh',
    roll_no: '24A31A43A6',
  },
  {
    name: 'Ruttala Kasi Viswanadh',
    roll_no: '24A31A43C4',
  },
  {
    name: 'K Durga Manognya',
    roll_no: '24A31A4377',
  },
];

export const mediaCoordinators: TechMediaCoordinatorInfo[] = [
  {
    name: 'Kondeti Purna Aravind Gowd',
    roll_no: '24A31A43H1',
  },
  {
    name: 'Gubbala Hishanth Kumar',
    roll_no: '25A35A4317',
  },
  {
    name: 'Praveen Ram Veer',
    roll_no: '24A31A43B9',
  },
  {
    name: 'Rai Nooka Raju',
    roll_no: '24A31A43C1',
  },
  {
    name: 'V. Joshika Akshaya Lakshmi Chaitanya',
    roll_no: '24A31A4331',
  },
  {
    name: 'N.A.Venkat',
    roll_no: '24A31A43B4',
  },
];
