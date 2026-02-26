import { useState, useEffect } from "react";
import axiosInstance from "../api/client";

export const useProgress = () => {
  const [progress, setProgress] = useState([]);
  const [userProgress, setUserProgress] = useState([]);

  useEffect(() => {
    axiosInstance("/progress/dashboard").then((res) => {
      setUserProgress(res.data);
    });
  }, []);

  const completeLesson = (courseId, lessonId) => {
    setProgress((prev) => {
      const existingProgress = prev.find((p) => p.courseId === courseId);

      if (existingProgress) {
        // Update existing progress
        return prev.map((p) =>
          p.courseId === courseId
            ? {
                ...p,
                completedLessons: [
                  ...new Set([...p.completedLessons, lessonId]),
                ],
                currentLessonId: lessonId,
              }
            : p
        );
      } else {
        // Create new progress entry
        const newProgress = {
          courseId,
          currentLessonId: lessonId,
          completedLessons: [lessonId],
        };
        return [...prev, newProgress];
      }
    });
  };

  const getCourseProgress = (courseId) => {
    return progress.find((p) => p.courseId === courseId);
  };

  const isLessonCompleted = (courseId, lessonId) => {
    const courseProgress = getCourseProgress(courseId);
    return courseProgress?.completedLessons.includes(lessonId) || false;
  };

  const getProgressPercentage = (courseId, totalLessons) => {
    const courseProgress = getCourseProgress(courseId);
    if (!courseProgress) return 0;
    return Math.round(
      (courseProgress.completedLessons.length / totalLessons) * 100
    );
  };

  return {
    progress,
    completeLesson,
    getCourseProgress,
    isLessonCompleted,
    getProgressPercentage,
  };
};
