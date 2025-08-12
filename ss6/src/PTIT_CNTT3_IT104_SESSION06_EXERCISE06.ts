class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }
}

let allStudents: Student[] = [];

class Classroom {
    private students: Student[];

    constructor() {
        this.students = [];
    }

    showStudents(): void {
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Tên: ${s.getName()}`);
        });
    }

    // Thêm học sinh vào lớp
    addStudent(student: Student): void {
        this.students.push(student);
    }

    // Lọc học sinh theo id
    filterStudent(id: number): Student | undefined {
        return this.students.find(s => s.getId() === id);
    }

    addStudentInClass(studentId: number): void {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1); // Xóa khỏi mảng allStudents
        } else {
            console.log(`Không tìm thấy học sinh với ID: ${studentId}`);
        }
    }
}

allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Cường"));
allStudents.push(new Student(4, "Dung"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));

const classA = new Classroom();
const classB = new Classroom();

classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);

classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);

console.log("\n=== Lớp A ===");
classA.showStudents();

console.log("\n=== Lớp B ===");
classB.showStudents();

console.log("\nMảng allStudents sau khi chia lớp:", allStudents);
