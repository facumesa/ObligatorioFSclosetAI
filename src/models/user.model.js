const bcrypt = require("bcryptjs");

const users = [
    {
        id: 1,
        name: "Facundo",
        username: "facuT",
        email: "facu@test.com",
        password: "$2b$10$yv7nKeLnPyJ.ckGge5PJW.L1taRZtwc6B.uIJ81fjS4w7WHdqBwmi",
        //facu123
        plan: "Plus",
        active: true
    },
    {
        id: 2,
        name: "Martina",
        username: "marti",
        email: "marti@test.com",
        password: "$2b$10$2W1hQP.YAPC31EFbuKt3L.NnL7K9RUat1GurmNNb/38bQ5sHrJr72",
        //marti123
        plan: "Plus",
        active: true
    },
    {
        id: 3,
        name: "Felipe",
        username: "feli",
        email: "feli@test.com",
        password: "$2b$10$jw4bRmK5E5Oeyky93iUOT.Be4M0fDBczMrvZEtgZ3m1Ka041MI9Oi",
        //feli123
        plan: "Plus",
        active: true
    }
];

const getUsers = () => users;

const isValidPassword = async (password, userPassword) => {
    const result = await bcrypt.compare(password, userPassword);
    return result;
}

const saveUser = async (name, username, email, password, plan) => {
    const lastUser = users[users.length - 1];
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        name,
        username,
        email,
        password : hashedPassword,
        plan : "Plus",
        active: true
    };
        if (lastUser) {
        newUser.id = lastUser.id + 1;
    } else {
        newUser.id = 1;
    }
    users.push(newUser);
    console.log(newUser);
    return newUser;
    
}

const findUserByUserName = (username) => {
  const user = users.find((u) => u.username == username);
  return user;
};

module.exports = {
    getUsers,
    saveUser,
    findUserByUserName,
    isValidPassword
};