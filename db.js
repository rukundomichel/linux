import mysql from 'mysql2'



export const connectDb = () => {

const db = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
});

    db.connect((err) => {
        if (err) {
            console.log(`Database connection Failde ${err}`)
        } else {
            console.log("Database connected!")
        }
    })
}