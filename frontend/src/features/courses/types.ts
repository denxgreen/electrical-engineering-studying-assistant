
export type Topic = {
    id: number;
    title: string;
    content: string;
    course_id: number;
};

export type Course = {
    id: number;
    title: string;
    description: string;
    topics: Array<Topic>
    teacher_id: string;
};

