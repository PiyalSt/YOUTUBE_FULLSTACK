import logo from './youtube_logo.png';
import music_logo from './music_profile.png';
import profile_pic from './profille_pic.avif';
import no_video from './no_video.png'

import video1 from './video_image_01.avif';
import video2 from './video_image_02.avif';
import video3 from './video_image_03.avif';
import video4 from './video_image_04.avif';
import video5 from './video_image_05.avif';
import video6 from './video_image_06.avif';
import video7 from './video_image_07.avif';
import video8 from './video_image_08.avif';
import video9 from './video_image_09.avif';
import video10 from './video_image_10.avif';
import video11 from './video_image_11.avif';
import video12 from './video_image_12.avif';

const assets = {
  logo,
  music_logo,
  video1,
  no_video,
}

export default assets;


export const videoAssets = [
    {
        id: 1,
        name: 'John Doe',
        title: 'JavaScript Fundamentals: Variables and Data Types',
        thumbnail: video1,
        duration: '20:45',
        views: '10.3k views',
        uploadDate: '44 minutes ago',
        profilePic: profile_pic,
        description: 'In this video, we will explore the basics of JavaScript, including variables and data types. Learn how to declare variables, understand different data types, and see practical examples of how to use them in your code.'
    },
    {
        id: 2,
        name: 'Jane Smith',
        title: 'Getting Started with Express.js',
        thumbnail: video2,
        duration: '22:18',
        views: '11k views',
        uploadDate: '5 hours ago',
        profilePic: profile_pic,
        description: 'Learn how to get started with Express.js and build your first web application.'
    },
    {
        id: 3,
        name: 'Michael Johnson',
        title: 'Building a RESTful API with Node.js and Express',
        thumbnail: video3,
        duration: '24:33',
        views: '14.5k views',
        uploadDate: '7 hours ago',
        profilePic: profile_pic,
        description: 'In this tutorial, we will walk you through the process of building a RESTful API using Node.js and Express. We will cover routing, middleware, and how to handle requests and responses effectively.'
    },
    {
        id: 4,
        name: 'Emily Davis',
        title: 'Introduction to React Native',
        thumbnail: video4,
        duration: '19:58',
        views: '10.9k views',
        uploadDate: '9 hours ago',
        profilePic: profile_pic,
        description: 'Get started with React Native and build your first mobile application.'
    },
    {
        id: 5,
        name: 'David Wilson',
        title: 'Node.js Authentication with Passport.js',
        thumbnail: video5,
        duration: '26:58',
        views: '21.9k views',
        uploadDate: '19 hours ago',
        profilePic: profile_pic,
        description: 'Learn how to implement authentication in Node.js using Passport.js.'
    },
    {
        id: 6,
        name: 'Sarah Thompson',
        title: 'Building a Real-Time Chat App with Socket.io',
        thumbnail: video6,
        duration: '42:15',
        views: '12.4k views',
        uploadDate: '1 day ago',
        profilePic: profile_pic,
        description: 'Learn how to build a real-time chat application using Socket.io.'
    },
    {
        id: 7,
        name: 'Chris Anderson',
        title: 'Mastering CSS Grid and Flexbox Layouts',
        thumbnail: video7,
        duration: '18:30',
        views: '8.5k views',
        uploadDate: '2 days ago',
        profilePic: profile_pic,
        description: 'Learn how to master CSS Grid and Flexbox layouts for modern web design.'
    },
    {
        id: 8,
        name: 'Jessica Lee',
        title: 'Next.js 15 Server Actions Explained',
        thumbnail: video8,
        duration: '15:45',
        views: '34.1k views',
        uploadDate: '3 days ago',
        profilePic: profile_pic,
        description: 'In this video, we will explore the new Server Actions feature in Next.js 15. Learn how to leverage server-side rendering and actions to enhance your web applications.'
    },
    {
        id: 9,
        name: 'Daniel Martinez',
        title: 'TypeScript Design Patterns Every Senior Dev Should Know',
        thumbnail: video9,
        duration: '55:20',
        views: '45.8k views',
        uploadDate: '5 days ago',
        profilePic: profile_pic,
        description: 'Discover the most effective TypeScript design patterns that every senior developer should know.'
    },
    {
        id: 10,
        name: 'Olivia Brown',
        title: 'Dockerizing a MERN Stack Application From Scratch',
        thumbnail: video10,
        duration: '31:10',
        views: '18.2k views',
        uploadDate: '1 week ago',
        profilePic: profile_pic,
        description: 'Learn how to dockerize a MERN stack application from scratch, including setting up Dockerfiles and Docker Compose.'
    },
    {
        id: 11,
        name: 'William Taylor',
        title: 'How to Optimize React Performance with useMemo and useCallback',
        thumbnail: video11,
        duration: '22:05',
        views: '29.3k views',
        uploadDate: '1 week ago',
        profilePic: profile_pic,
        description: 'In this video, we will explore how to optimize React performance using the useMemo and useCallback hooks. Learn when and how to use these hooks to prevent unnecessary re-renders and improve the efficiency of your React applications.'
    },
    {
        id: 12,
        name: 'Sophia Anderson',
        title: 'Introduction to PostgreSQL for Beginners',
        thumbnail: video12,
        duration: '1:05:40',
        views: '52.0k views',
        uploadDate: '2 weeks ago',
        profilePic: profile_pic,
        description: 'Get started with PostgreSQL, a powerful open-source relational database system. Learn the basics of database design, SQL queries, and how to interact with PostgreSQL using various tools and libraries.'
    },
]
