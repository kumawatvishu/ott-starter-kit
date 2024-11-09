import { faker } from "@faker-js/faker";

export const database = {
  users: [],
  profiles: [],
};

export const uniqueID = (function () {
  let id = 0;
  return function () {
    id++;
    return id;
  };
})();

//generate unique email using faker
//generate unique id

function createUser() {
  const user = {
    id: uniqueID(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: 123456,
  };
  return user;
}

function createProfile(userId) {
  database["profiles"].push({
    id: uniqueID(),
    name: faker.person.fullName(),
    profilePic: faker.image.avatar(),
    userId: userId,
  });
}

function createUsers(number) {
  for (let i = 0; i < number; i++) {
    const user = createUser();
    database["users"].push(user);
    createProfiles(3, user.id);
  }
}

function createProfiles(number, userId) {
  for (let i = 0; i < number; i++) {
    createProfile(userId);
  }
}

export function createDatabase() {
  //create users and profiles
  createUsers(20);
}
