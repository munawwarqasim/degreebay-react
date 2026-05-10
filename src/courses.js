import { undergraduateCourses } from '@/data/undergraduate';
import { postgraduateCourses } from '@/data/postgraduate';
import { diplomaCourses } from '@/data/diploma';
import { mcaCourses } from '@/data/pg/mca';
import { mswCourses } from '@/data/pg/msw';


export const courses = {
  ...undergraduateCourses,
  ...postgraduateCourses,
  ...diplomaCourses,
  ...mcaCourses,
  ...mswCourses,
};