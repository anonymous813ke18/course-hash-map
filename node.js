function Node (key, value) {
    let nextNode = null;

    return {
        key,
        value,
        nextNode,
    }
}

export { Node }