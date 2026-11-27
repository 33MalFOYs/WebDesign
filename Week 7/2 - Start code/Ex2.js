// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "Steav", lastName: "Sok", batch: 1, age: 20 },
  { firstName: "Phoum", lastName: "Chan", batch: 1, age: 22 },
  { firstName: "Beoun", lastName: "Kim", batch: 2, age: 21 },
  { firstName: "Ah", lastName: "Lim", batch: 1, age: 19 },
  { firstName: "Ah", lastName: "Tan", batch: 2, age: 23 }, // Duplicate first name, but a different last name and batch
];

/**
 * Update 1 student's age, given his/her first name, last name, and batch.
 * @param {string} firstName - the student first name
 * @param {string} lastName - the student last name
 * @param {number} batch - the student's batch
 * @param {number} newAge - the student's new age
 */
function updateStudentAge(firstName, lastName, batch, newAge) {
  const student = STUDENTS_DATA.find(
    (s) =>
      s.firstName === firstName &&
      s.lastName === lastName &&
      s.batch === batch,
  );
  if (student) {
    student.age = newAge;
  }
}

// 1 - Update An age to 30
updateStudentAge("Ah", "Lim", 1, 30);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
