const MULTI_PART_DB_NAME = "MultiplePartSearchDB";
const MULTI_PART_STORE_NAME = "uploadedFiles";
const MULTI_PART_FILE_KEY = "multiple_part_search_file";

const openMultiPartDB = () => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(MULTI_PART_DB_NAME, 1);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;

            if (!db.objectStoreNames.contains(MULTI_PART_STORE_NAME)) {
                db.createObjectStore(MULTI_PART_STORE_NAME);
            }
        };

        request.onsuccess = (event) => {
            resolve(event.target.result);
        };

        request.onerror = (event) => {
            reject(event.target.error);
        };
    });
};

// Save Uploaded File
export const saveMultiplePartFile = async (file) => {
    try {
        if (!file) return false;

        const db = await openMultiPartDB();

        return await new Promise((resolve, reject) => {
            const transaction = db.transaction(
                MULTI_PART_STORE_NAME,
                "readwrite"
            );

            const store = transaction.objectStore(MULTI_PART_STORE_NAME);

            store.put(file, MULTI_PART_FILE_KEY);

            transaction.oncomplete = () => {
                db.close();
                resolve(true);
            };

            transaction.onerror = () => {
                db.close();
                reject(transaction.error);
            };

            transaction.onabort = () => {
                db.close();
                reject(transaction.error);
            };
        });
    } catch (error) {
        console.error("Save Multiple Part File Error:", error);
        return false;
    }
};

// Get Previously Uploaded File
export const getMultiplePartFile = async () => {
    try {
        const db = await openMultiPartDB();

        return await new Promise((resolve, reject) => {
            const transaction = db.transaction(
                MULTI_PART_STORE_NAME,
                "readonly"
            );

            const store = transaction.objectStore(MULTI_PART_STORE_NAME);

            const request = store.get(MULTI_PART_FILE_KEY);

            request.onsuccess = () => {
                db.close();
                resolve(request.result || null);
            };

            request.onerror = () => {
                db.close();
                reject(request.error);
            };
        });
    } catch (error) {
        console.error("Get Multiple Part File Error:", error);
        return null;
    }
};

// Delete Previously Uploaded File
export const deleteMultiplePartFile = async () => {
    try {
        const db = await openMultiPartDB();

        return await new Promise((resolve, reject) => {
            const transaction = db.transaction(
                MULTI_PART_STORE_NAME,
                "readwrite"
            );

            const store = transaction.objectStore(MULTI_PART_STORE_NAME);

            store.delete(MULTI_PART_FILE_KEY);

            transaction.oncomplete = () => {
                db.close();
                resolve(true);
            };

            transaction.onerror = () => {
                db.close();
                reject(transaction.error);
            };

            transaction.onabort = () => {
                db.close();
                reject(transaction.error);
            };
        });
    } catch (error) {
        console.error("Delete Multiple Part File Error:", error);
        return false;
    }
};
