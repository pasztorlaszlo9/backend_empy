import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const Employee = sequelize.define('employee', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: { type: DataTypes.STRING, allowNull: false},
    city: { type: DataTypes.STRING, allowNull: true},
    salary: { type: DataTypes.DOUBLE, defaultValue: 0}
})

/*
A model és az adatbázis 
szinkronizálása, nem erőltetve. 
*/
sequelize.sync({
    force: false
})
export default Employee