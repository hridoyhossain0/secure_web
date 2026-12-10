import { userCollection, type User } from "./user.model.ts";

const allUserData = async(): Promise<User[]> => {
    const cursor = userCollection.find();
    const result = await cursor.toArray();
    return result;
};

export default {
    allUserData
}