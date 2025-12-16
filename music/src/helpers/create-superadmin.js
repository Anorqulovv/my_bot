import User from '../schemas/users.schema.js'
import { Roles } from '../enums/index.js'
import { envConfig } from '../config/index.js'
import crypto from '../utils/crypto.js'

export async function createSuperAdmin() {
    try {
        const existsSuperAdmin = await User.findOne({ role: Roles.SUPERADMIN })
        if (!existsSuperAdmin) {
            const superAdmin = await User.create({
                role: Roles.SUPERADMIN,
                username: envConfig.SUPERADMIN.USERNAME,
                email: envConfig.SUPERADMIN.EMAIL,
                hashedPassword: await crypto.decode(envConfig.SUPERADMIN.PASSWORD)
            })
            console.log('Super admin created successfully', superAdmin);
        }
    } catch (error) {
        console.log('Error on creating superadmin', error);
    }
}
