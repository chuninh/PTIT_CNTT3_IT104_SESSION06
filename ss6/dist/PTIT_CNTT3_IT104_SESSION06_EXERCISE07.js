class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}
let allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Tên: ${s.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(studentId) {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh với ID: ${studentId}`);
        }
    }
    removeStudent(studentId) {
        const index = this.students.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            // Thêm lại vào mảng allStudents
            allStudents.push(this.students[index]);
            // Xóa khỏi lớp
            this.students.splice(index, 1);
            console.log(`Đã xóa học sinh ID ${studentId} khỏi lớp và đưa về allStudents.`);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${studentId} trong lớp.`);
        }
    }
    editStudent(studentId, newName) {
        const student = this.students.find(s => s.getId() === studentId);
        if (student) {
            student.setName(newName);
            console.log(`Đã cập nhật tên học sinh ID ${studentId} thành "${newName}".`);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${studentId} để chỉnh sửa.`);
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
// Chia học sinh
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("\n=== Lớp A ban đầu ===");
classA.showStudents();
classA.removeStudent(2);
console.log("\n=== Lớp A sau khi xóa học sinh ID 2 ===");
classA.showStudents();
classA.editStudent(1, "Anh Tuấn");
console.log("\n=== Lớp A sau khi đổi tên học sinh ID 1 ===");
classA.showStudents();
console.log("\nMảng allStudents hiện tại:");
allStudents.forEach(s => console.log(`ID: ${s.getId()}, Tên: ${s.getName()}`));
