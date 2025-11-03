import Sequelize from 'sequelize'
import dotenvFlow from 'dotenv-flow'
dotenvFlow.config()
 
const sequelize = new Sequelize(
    process.env.DB_NAME, //adatbázis név
    process.env.DB_USER, //felhasználó neve
    process.env.DB_PASS, //felhasználó jelszava
    {
        dialect: process.env.DB_DIALECT,
        host: process.env.DB_HOST,
        dialectOptions: {}
    }
)
 
export default sequelize