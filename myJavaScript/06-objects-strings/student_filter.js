let students = [
    { name: "Rahul", marks: 80 },
    { name: "Amit", marks: 45 },
    { name: "Jay", marks: 90 },
    { name: "Raj", marks: 60 }
];

for (let i = 0; i < students.length; i++) {
    if (students[i].marks >= 60) {
        console.log(students[i].name, students[i].marks);
    }
}
