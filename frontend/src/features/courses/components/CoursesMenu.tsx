import CourseItem from "./CourseItem"

export default function CoursesMenu({courses} : {courses:Array<any>}) {

    return (
	<ul className="course-menu">
	    {courses.map((course) => (
		<CourseItem title={course.title} key={course.id} />
	    ))}	
	</ul>
    );
}
