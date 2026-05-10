import { maCourses } from './pg/ma';
import { mscCourses } from './pg/msc';
import { mbaCourses } from './pg/mba';
import { mcomCourses } from './pg/mcom';
import { mcaCourses } from './pg/mca';

export const postgraduateCourses = {
  ...mbaCourses,
  ...mcaCourses,
  ...mscCourses,
  ...mcomCourses,
  ...maCourses,
};