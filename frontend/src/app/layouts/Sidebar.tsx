import CoursesMenu from "../../features/courses/components/CoursesMenu";

export default function Sidebar() {
    const courses = [
	{id: 1, title: "Electrical Engineering"},
	{id: 2, title: "Machine Learning"}
    ];
    
    return (
	<aside className="sidebar">
	    <CoursesMenu courses={courses} />	
	</aside>
    );
}
