export const storeData = async (key: string, value: string) => {
    try {
        await localStorage.setItem(key, value);
    } catch (e) {
        console.warn(e);
        throw new Error("can't write data");
    }
};

export const getData = async (key: string) => {
    try {
        const value = await localStorage.getItem(key);
        return value;
    } catch (e) {
        console.warn(e);
        return null;
    }
};

export const storeObjectData = async (key: string, value: object) => {
    try {
        const jsonValue = JSON.stringify(value);
        await localStorage.setItem(key, jsonValue);
    } catch (e) {
        console.warn(e);
        throw new Error("can't write data");
    }
};

interface IGetObjectData<T> {
    (key: string): Promise<T | null>;
}

export const getObjectData: IGetObjectData<any> = async (
    key: string
) => {
    try {
        const jsonValue = await localStorage.getItem(key);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.warn(e);
        return null;
    }
};

export const removeValue = async (key: string) => {
    try {
        await localStorage.removeItem(key);
    } catch (e) {
        console.warn(e);
        throw new Error("can't remove data");
    }
};
