import React from 'react';
import { useParams } from 'react-router-dom';
import GenericCoursePage from './GenericCoursePage';
import { courses } from '@/courses';

const CourseRouterPage = () => {
    const { courseId } = useParams();
    const courseData = courses[courseId];

    if (!courseData) {
        return <div>Course not found</div>;
    }

    return <GenericCoursePage courseData={courseData} />;
};

export default CourseRouterPage;