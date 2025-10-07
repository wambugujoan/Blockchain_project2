// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract StudentRecords {
    struct Student {
        string name;
        string admissionNumber;
        string course;
    }

    mapping(uint => Student) private students;
    uint public studentCount;

    // Add new student
    function addStudent(string memory _name, string memory _admissionNumber, string memory _course) public {
        studentCount++;
        students[studentCount] = Student(_name, _admissionNumber, _course);
    }

    // Get student by ID
    function getStudent(uint _id) public view returns (string memory, string memory, string memory) {
        require(_id > 0 && _id <= studentCount, "Invalid student ID");
        Student memory s = students[_id];
        return (s.name, s.admissionNumber, s.course);
    }

    // Update student
    function updateStudent(uint _id, string memory _name, string memory _admissionNumber, string memory _course) public {
        require(_id > 0 && _id <= studentCount, "Invalid student ID");
        students[_id] = Student(_name, _admissionNumber, _course);
    }

    // Delete student
    function deleteStudent(uint _id) public {
        require(_id > 0 && _id <= studentCount, "Invalid student ID");
        delete students[_id];
    }
}
