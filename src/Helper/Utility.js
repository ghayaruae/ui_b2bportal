// exports.CreateTree = async (data) => {
//     const nodes = {};
//     const rootNodes = [];

//     await data.forEach(item => {
//         const node = new Node(item.STR_ID, item.STR_NODE_NAME, item.TotalPrices);
//         nodes[item.STR_ID] = node;
//     });

//     data.forEach(item => {
//         const node = nodes[item.STR_ID];
//         if (item.STR_ID_PARENT === null) {
//             rootNodes.push(node);
//         } else {
//             const parentNode = nodes[item.STR_ID_PARENT];
//             try {
//                 if (node.TotalPrices > 0) {
//                     parentNode.addChild(node);
//                 }
//             } catch (err) {
//             }

//         }
//     });
//     var tree = rootNodes.map(node => node.toDict());

//     return tree;
// }


// class Node {
//     constructor(STR_ID, STR_NODE_NAME, TotalPrices) {
//         this.STR_ID = STR_ID;
//         this.STR_NODE_NAME = STR_NODE_NAME;
//         this.TotalPrices = TotalPrices;
//         this.children = [];
//     }

//     addChild(childNode) {
//         this.children.push(childNode);
//     }

//     toDict() {
//         return {
//             STR_ID: this.STR_ID,
//             STR_NODE_NAME: this.STR_NODE_NAME,
//             TotalPrices: this.TotalPrices,
//             children: this.children.map(child => child.toDict())
//         };
//     }
// }




// exports.CreateTree = async (data) => {
//     if (!Array.isArray(data) || data.length === 0) {
//         return [];
//     }

//     const nodes = {};
//     const rootNodes = [];

//     // Create all nodes: only top-level department nodes (STR_ID_PARENT === null, STR_LEVEL === 1)
//     // retain B2B department str_image_url; child categories use GDC category images.
//     data.forEach(item => {
//         const isTopLevelDepartment =
//             item.STR_ID_PARENT === null &&
//             (item.STR_LEVEL === undefined || item.STR_LEVEL === null || Number(item.STR_LEVEL) === 1);

//         const node = new Node(
//             item.STR_ID,
//             item.STR_NODE_NAME,
//             item.TotalPrices,
//             isTopLevelDepartment ? item.str_image_url : null,
//             item.STR_ID_PARENT ?? null,
//             item.STR_LEVEL ?? null
//         );

//         nodes[item.STR_ID] = node;
//     });

//     // Assign children to parents
//     data.forEach(item => {
//         const node = nodes[item.STR_ID];

//         if (item.STR_ID_PARENT === null) {
//             rootNodes.push(node);
//         } else {
//             const parentNode = nodes[item.STR_ID_PARENT];

//             if (parentNode && node.TotalPrices > 0) {
//                 parentNode.addChild(node);
//             }
//         }
//     });

//     const tree = rootNodes.map(node => node.toDict());

//     return tree;
// };


// class Node {
//     constructor(STR_ID, STR_NODE_NAME, TotalPrices, str_image_url, STR_ID_PARENT = null, STR_LEVEL = null) {
//         this.STR_ID = STR_ID;
//         this.STR_NODE_NAME = STR_NODE_NAME;
//         this.TotalPrices = TotalPrices;
//         this.str_image_url = str_image_url || null;
//         this.STR_ID_PARENT = STR_ID_PARENT;
//         this.STR_LEVEL = STR_LEVEL;
//         this.children = [];
//     }

//     addChild(childNode) {
//         this.children.push(childNode);
//     }

//     toDict() {
//         return {
//             STR_ID: this.STR_ID,
//             STR_NODE_NAME: this.STR_NODE_NAME,
//             TotalPrices: this.TotalPrices,
//             str_image_url: this.str_image_url,
//             STR_ID_PARENT: this.STR_ID_PARENT,
//             STR_LEVEL: this.STR_LEVEL,
//             children: this.children.map(child => child.toDict())
//         };
//     }
// }




exports.CreateTree = async (data) => {
    if (!Array.isArray(data) || data.length === 0) {
        return [];
    }

    const nodes = {};
    const rootNodes = [];

    // Create nodes while preserving image URLs for every category level
    data.forEach((item) => {
        const node = new Node(
            item.STR_ID,
            item.STR_NODE_NAME,
            item.TotalPrices,
            item.str_image_url || null,
            item.STR_ID_PARENT ?? null,
            item.STR_LEVEL ?? null
        );

        nodes[item.STR_ID] = node;
    });

    // Build parent-child relationships
    data.forEach((item) => {
        const node = nodes[item.STR_ID];

        if (item.STR_ID_PARENT === null || item.STR_ID_PARENT === undefined) {
            rootNodes.push(node);
        } else {
            const parentNode = nodes[item.STR_ID_PARENT];

            if (parentNode && Number(node.TotalPrices) > 0) {
                parentNode.addChild(node);
            }
        }
    });

    return rootNodes.map((node) => node.toDict());
};


class Node {
    constructor(
        STR_ID,
        STR_NODE_NAME,
        TotalPrices,
        str_image_url,
        STR_ID_PARENT = null,
        STR_LEVEL = null
    ) {
        this.STR_ID = STR_ID;
        this.STR_NODE_NAME = STR_NODE_NAME;
        this.TotalPrices = TotalPrices;
        this.str_image_url = str_image_url || null;
        this.STR_ID_PARENT = STR_ID_PARENT;
        this.STR_LEVEL = STR_LEVEL;
        this.children = [];
    }

    addChild(childNode) {
        this.children.push(childNode);
    }

    toDict() {
        return {
            STR_ID: this.STR_ID,
            STR_NODE_NAME: this.STR_NODE_NAME,
            TotalPrices: this.TotalPrices,
            str_image_url: this.str_image_url,
            STR_ID_PARENT: this.STR_ID_PARENT,
            STR_LEVEL: this.STR_LEVEL,
            children: this.children.map((child) => child.toDict()),
        };
    }
}
